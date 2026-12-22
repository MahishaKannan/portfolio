import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createApp } from "../src/app.js";

let server, base, sent = [];

before(async () => {
  process.env.GMAIL_USER = "test@example.com";
  process.env.GMAIL_APP_PASSWORD = "fake";
  const app = createApp({ sendMail: async (d) => { sent.push(d); } });
  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(() => server.close());

const post = (body) =>
  fetch(`${base}/api/contact`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });

test("GET /api/health", async () => {
  const r = await fetch(`${base}/api/health`);
  assert.equal(r.status, 200);
  assert.equal((await r.json()).ok, true);
});

test("GET /api/profile returns resume data", async () => {
  const p = await (await fetch(`${base}/api/profile`)).json();
  assert.equal(p.name, "Mahisha K");
  assert.equal(p.projects[0].name, "Resumeora");
  assert.ok(p.certifications.length >= 5);
});

test("POST /api/contact rejects invalid input", async () => {
  const r = await post({ name: "A", email: "bad", message: "short" });
  assert.equal(r.status, 400);
  const j = await r.json();
  assert.ok(j.errors.name && j.errors.email && j.errors.message);
});

test("POST /api/contact sends a valid message", async () => {
  const r = await post({ name: "Priya Raman", email: "priya@company.com", subject: "Internship", message: "Hi Mahisha, loved your portfolio!" });
  assert.equal(r.status, 200);
  assert.equal((await r.json()).delivered, true);
  assert.equal(sent.at(-1).email, "priya@company.com");
});

test("POST /api/contact silently drops honeypot spam", async () => {
  const before = sent.length;
  const r = await post({ name: "Bot", email: "bot@spam.com", message: "Buy now buy now", website: "spam.com" });
  assert.equal(r.status, 200);
  assert.equal(sent.length, before);
});

test("unknown API route returns 404 JSON", async () => {
  const r = await fetch(`${base}/api/nope`);
  assert.equal(r.status, 404);
});
