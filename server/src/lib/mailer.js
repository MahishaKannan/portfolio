import nodemailer from "nodemailer";
import { escapeHtml } from "./validate.js";

// Two ways to send email:
//  1. Brevo HTTP API  (BREVO_API_KEY + MAIL_FROM) — works on Render's free plan,
//     which blocks the SMTP ports Gmail needs. Use this in production.
//  2. Gmail SMTP      (GMAIL_USER + GMAIL_APP_PASSWORD) — works on your laptop.
// If both are set, Brevo is used.

const useBrevo = () => Boolean(process.env.BREVO_API_KEY && (process.env.MAIL_FROM || process.env.GMAIL_USER));
const useGmail = () => Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);

export const mailConfigured = () => useBrevo() || useGmail();
export const mailProvider = () => (useBrevo() ? "brevo" : useGmail() ? "gmail" : "none");

let transporter = null;
function gmailTransport() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, "") }
    });
  }
  return transporter;
}

async function brevoSend({ fromName, to, replyTo, subject, html, text }) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({
      sender: { name: fromName, email: process.env.MAIL_FROM || process.env.GMAIL_USER },
      to: [{ email: to }],
      ...(replyTo ? { replyTo } : {}),
      subject,
      htmlContent: html,
      textContent: text
    })
  });
  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Brevo ${res.status}: ${body.slice(0, 300)}`);
  }
}

async function send({ fromName, to, replyTo, subject, html, text }) {
  if (useBrevo()) return brevoSend({ fromName, to, replyTo, subject, html, text });
  return gmailTransport().sendMail({
    from: `"${fromName}" <${process.env.GMAIL_USER}>`,
    to,
    ...(replyTo ? { replyTo: `"${replyTo.name}" <${replyTo.email}>` } : {}),
    subject,
    html,
    text
  });
}

const shell = (title, body) => `
<div style="font-family:Segoe UI,Arial,sans-serif;background:#0f0a1c;padding:32px">
  <div style="max-width:560px;margin:auto;background:#1b1230;border:1px solid #3a2552;border-radius:18px;overflow:hidden">
    <div style="padding:22px 26px;background:linear-gradient(110deg,#ff8fcf,#b8a1ff);color:#1a0b19">
      <div style="font-size:13px;opacity:.8">Mahisha K · Portfolio</div>
      <div style="font-size:20px;font-weight:700">${title}</div>
    </div>
    <div style="padding:24px 26px;color:#f6eefb;font-size:15px;line-height:1.6">${body}</div>
  </div>
</div>`;

export async function sendContactEmails({ name, email, subject, message }) {
  const to = process.env.CONTACT_TO || process.env.MAIL_FROM || process.env.GMAIL_USER;
  const safeMsg = escapeHtml(message).replace(/\n/g, "<br>");
  const cleanName = name.replace(/"/g, "");

  // 1) Notify Mahisha. Reply-To is the visitor, so pressing Reply answers them.
  await send({
    fromName: "Portfolio Contact",
    to,
    replyTo: { name: cleanName, email },
    subject: `Portfolio: ${subject}`,
    text: `From: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
    html: shell(
      "New message from your portfolio",
      `<p><b>Name:</b> ${escapeHtml(name)}<br><b>Email:</b> <a style="color:#ffb3d1" href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a><br><b>Subject:</b> ${escapeHtml(subject)}</p>
       <div style="margin-top:14px;padding:16px;border-radius:12px;background:#130a1d;border:1px solid #3a2552">${safeMsg}</div>
       <p style="color:#c4b2d4;font-size:13px;margin-top:18px">Press Reply to answer ${escapeHtml(name)} directly.</p>`
    )
  });

  // 2) Optional auto-reply to the visitor.
  if (String(process.env.SEND_AUTO_REPLY).toLowerCase() === "true") {
    await send({
      fromName: "Mahisha K",
      to: email,
      replyTo: { name: "Mahisha K", email: to },
      subject: "Thanks for reaching out — Mahisha K",
      text: `Hi ${name},\n\nThank you for your message! I've received it and will get back to you soon.\n\nYour message:\n${message}\n\n— Mahisha K`,
      html: shell(
        `Thanks, ${escapeHtml(name)}!`,
        `<p>Thank you for reaching out. I've received your message and will get back to you soon.</p>
         <div style="margin-top:14px;padding:16px;border-radius:12px;background:#130a1d;border:1px solid #3a2552;color:#c4b2d4">${safeMsg}</div>
         <p style="margin-top:18px">— Mahisha K</p>`
      )
    });
  }
}
