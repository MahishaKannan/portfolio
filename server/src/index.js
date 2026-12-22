import { createApp } from "./app.js";
import { mailProvider } from "./lib/mailer.js";

const PORT = Number(process.env.PORT) || 5000;

createApp().listen(PORT, () => {
  console.log(`\n  ✦ Mahisha portfolio API running on http://localhost:${PORT}`);
  const p = mailProvider();
  console.log(`  ✦ Email delivery: ${p === "brevo" ? "Brevo API ✔" : p === "gmail" ? "Gmail configured ✔" : "NOT configured — see server/.env.example"}\n`);
});
