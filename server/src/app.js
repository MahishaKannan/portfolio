import express from "express";
import helmet from "helmet";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { profile } from "../../shared/profile.js";
import { validateContact } from "./lib/validate.js";
import { saveMessage, updateMessage } from "./lib/store.js";
import { mailConfigured, sendContactEmails } from "./lib/mailer.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const CLIENT_DIST = join(__dirname, "../../client/dist");

export function createApp({ sendMail = sendContactEmails } = {}) {
  const app = express();
  const isProd = process.env.NODE_ENV === "production";

  app.set("trust proxy", 1);
  app.disable("x-powered-by");

  app.use(
    helmet({
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
          fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
          imgSrc: ["'self'", "data:", "blob:"],
          connectSrc: ["'self'"],
          workerSrc: ["'self'", "blob:"]
        }
      },
      crossOriginEmbedderPolicy: false
    })
  );

  if (!isProd) app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
  app.use(express.json({ limit: "20kb" }));

  // ---------- API ----------
  app.get("/api/health", (_req, res) =>
    res.json({ ok: true, mail: mailConfigured() ? "configured" : "not-configured", time: new Date().toISOString() })
  );

  app.get("/api/profile", (_req, res) => {
    res.set("Cache-Control", "public, max-age=300");
    res.json(profile);
  });

  const contactLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { ok: false, error: "Too many messages from this device. Please try again in a few minutes." }
  });

  app.post("/api/contact", contactLimiter, async (req, res) => {
    const result = validateContact(req.body);

    // Honeypot hit: pretend success so bots learn nothing, but keep a record
    if (result.isSpam) {
      console.warn(`[contact] Blocked as spam (hidden field filled) from ${result.data.email}`);
      await saveMessage({ ...result.data, ip: req.ip, status: "blocked-spam" });
      return res.status(200).json({ ok: true, delivered: true, message: "Thank you! Your message is on its way." });
    }

    if (!result.ok) return res.status(400).json({ ok: false, error: "Please fix the highlighted fields.", errors: result.errors });

    const record = await saveMessage({ ...result.data, ip: req.ip, status: "received" });

    if (!mailConfigured()) {
      console.warn("[contact] Gmail not configured — message saved to server/data/messages.json only.");
      return res.status(202).json({
        ok: true,
        delivered: false,
        message: "Thanks! Your message was saved. (Email delivery isn't configured on this server yet.)"
      });
    }

    try {
      await sendMail(result.data);
      await updateMessage(record.id, { status: "emailed" });
      return res.json({ ok: true, delivered: true, message: "Thank you! Your message is on its way to Mahisha's inbox." });
    } catch (err) {
      console.error("[contact] Gmail send failed:", err.message);
      await updateMessage(record.id, { status: "email-failed", error: err.message });
      return res.status(502).json({
        ok: false,
        error: "Your message was saved, but email delivery failed. Please email mahishakannan2007@gmail.com directly."
      });
    }
  });

  app.use("/api", (_req, res) => res.status(404).json({ ok: false, error: "Not found" }));

  // ---------- Frontend (production build) ----------
  if (existsSync(CLIENT_DIST)) {
    app.use(express.static(CLIENT_DIST, { maxAge: "7d", index: false }));
    app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(join(CLIENT_DIST, "index.html")));
  }

  // ---------- Errors ----------
  app.use((err, _req, res, _next) => {
    if (err.type === "entity.parse.failed") return res.status(400).json({ ok: false, error: "Invalid JSON body." });
    if (err.type === "entity.too.large") return res.status(413).json({ ok: false, error: "Message is too large." });
    console.error(err);
    res.status(500).json({ ok: false, error: "Something went wrong. Please try again." });
  });

  return app;
}
