// Validates and normalises a contact-form submission.
// Returns { ok: true, data } or { ok: false, errors: { field: message } }.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

export function validateContact(body = {}) {
  const name = clean(body.name);
  const email = clean(body.email).toLowerCase();
  const subject = clean(body.subject);
  // Keep line breaks in the message, only trim ends
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const honeypot = clean(body.hp_check_7); // hidden field: real visitors never see or fill it

  const errors = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "Name is too long.";

  if (!EMAIL_RE.test(email) || email.length > 120) errors.email = "Please enter a valid email address.";

  if (subject.length > 120) errors.subject = "Subject is too long (max 120 characters).";

  if (message.length < 10) errors.message = "Message should be at least 10 characters.";
  else if (message.length > 3000) errors.message = "Message is too long (max 3000 characters).";

  return {
    ok: Object.keys(errors).length === 0,
    isSpam: honeypot.length > 0,
    errors,
    data: { name, email, subject: subject || "New message from your portfolio", message }
  };
}

export const escapeHtml = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
