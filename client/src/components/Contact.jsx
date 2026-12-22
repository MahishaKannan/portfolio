import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, Check, Copy, Loader2 } from "lucide-react";
import { LinkedinIcon } from "./Icons.jsx";
import Magnetic from "./Magnetic.jsx";

const empty = { name: "", email: "", subject: "", message: "", hp_check_7: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid email address.";
  if (f.message.trim().length < 10) e.message = "Message should be at least 10 characters.";
  return e;
}

export default function Contact({ profile }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ state: "idle", text: "" });
  const [copied, setCopied] = useState(false);

  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  async function submit(e) {
    e.preventDefault();
    const v = validate(form);
    setErrors(v);
    if (Object.keys(v).length) return setStatus({ state: "error", text: "Please fix the highlighted fields." });

    setStatus({ state: "sending", text: "Sending your message…" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        return setStatus({ state: "error", text: data.error || "Something went wrong. Please try again." });
      }
      setForm(empty);
      setStatus({ state: "success", text: data.message || "Thank you! Your message is on its way." });
    } catch {
      setStatus({
        state: "error",
        text: `Couldn't reach the server. Please email me directly at ${profile.email}.`
      });
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { /* clipboard blocked */ }
  };

  return (
    <section className="contact section-wrap section-pad" id="contact">
      <div className="contact-head">
        <div className="contact-stars">✦　✧　·　✦　·　✧</div>
        <span className="eyebrow" data-reveal>YOUR NEXT HELLO COULD START SOMETHING</span>
        <h2 data-reveal>Let's make<br /><em>something meaningful.</em></h2>
      </div>

      <div className="contact-grid">
        <div className="contact-info" data-reveal>
          <p>Hiring for an internship, building a hackathon team or just want to talk tech? Send a message — it lands straight in my Gmail inbox, and you'll get a confirmation email.</p>
          <div className="contact-ways">
            <div className="way">
              <span className="way-icon"><Mail size={18} /></span>
              <a href={`mailto:${profile.email}`}><small>Email</small>{profile.email}</a>
              <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address">
                {copied ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
            <div className="way"><span className="way-icon"><Phone size={18} /></span><a href={`tel:${profile.phoneHref}`}><small>Phone</small>{profile.phone}</a></div>
            <div className="way"><span className="way-icon"><LinkedinIcon /></span><a href={profile.links.linkedin} target="_blank" rel="noreferrer"><small>LinkedIn</small>mahisha-kannan</a></div>
            <div className="way"><span className="way-icon"><MapPin size={18} /></span><span><small>Location</small>{profile.location}</span></div>
          </div>
        </div>

        <form className="contact-form" onSubmit={submit} noValidate data-reveal>
          <div className="row">
            <label>Your name
              <input id="c-name" value={form.name} onChange={set("name")} autoComplete="name" placeholder="Priya Raman" aria-invalid={!!errors.name} />
              {errors.name && <em className="err">{errors.name}</em>}
            </label>
            <label>Your email
              <input id="c-email" type="email" value={form.email} onChange={set("email")} autoComplete="email" placeholder="you@company.com" aria-invalid={!!errors.email} />
              {errors.email && <em className="err">{errors.email}</em>}
            </label>
          </div>
          <label>Subject
            <input id="c-subject" value={form.subject} onChange={set("subject")} placeholder="Internship opportunity" maxLength={120} />
            {errors.subject && <em className="err">{errors.subject}</em>}
          </label>
          <label>Message
            <textarea id="c-message" value={form.message} onChange={set("message")} rows={6} maxLength={3000} placeholder="Hi Mahisha, I came across your portfolio and…" aria-invalid={!!errors.message} />
            {errors.message && <em className="err">{errors.message}</em>}
          </label>
          {/* Honeypot: hidden from people, bots fill it in */}
          <input className="hp" type="text" tabIndex={-1} autoComplete="new-password" data-lpignore="true" data-1p-ignore value={form.hp_check_7} onChange={set("hp_check_7")} aria-hidden="true" name="hp_check_7" />

          <div className="form-foot">
            <Magnetic>
              <button className="button primary" type="submit" disabled={status.state === "sending"}>
                {status.state === "sending" ? <Loader2 className="spin" size={17} /> : <Send size={17} />}
                {status.state === "sending" ? "Sending…" : "Send message"}
              </button>
            </Magnetic>
            <p className={`form-status ${status.state}`} role="status" aria-live="polite">{status.text}</p>
          </div>
        </form>
      </div>
    </section>
  );
}
