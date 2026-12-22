# ✦ Mahisha K — Futuristic Full-Stack Portfolio

A cosmic, editorial portfolio with a real backend.
🌐 **Live Website:** https://mahisha-portfolio.onrender.com

💻 **GitHub Repository:** https://github.com/MahishaKannan/portfolio

| Layer | Tech |
|---|---|
| 3D | **Three.js** via **React Three Fiber** + **drei** — glossy morphing planet, glowing rings, orbiting moons, starfield, sparkles, mouse parallax, scroll-driven motion |
| Motion | **GSAP** + **ScrollTrigger** (pinned horizontal projects, timeline that draws itself, counters, reveals, magnetic buttons, 3D tilt cards) and **Lenis** smooth scrolling |
| Frontend | **React 19** + **Vite 8**, custom cursor, intro loader, fully responsive, reduced-motion support |
| Backend | **Node.js + Express 5** REST API · **Nodemailer** Gmail delivery with auto-reply · rate limiting · honeypot spam filter · Helmet security headers · JSON message backup |

All content (projects, skills, certificates…) lives in **one file: `shared/profile.js`**. The backend serves it at `/api/profile` and the frontend renders it.

---

## 1. Run it on your laptop (VS Code)

Requires **Node.js 20.12 or newer** → https://nodejs.org

```bash
# inside the mahisha-portfolio folder
npm run setup        # installs root, server and client packages (first time only)
npm run dev          # starts API (port 5000) + website (port 5173) together
```

Open **http://localhost:5173**.

## 2. Turn on Gmail delivery for the contact form

1. Turn on **2-Step Verification** on your Google account.
2. Create an **App Password**: https://myaccount.google.com/apppasswords (name it "Portfolio").
3. Copy `server/.env.example` to `server/.env` and paste the 16-character password:

```env
GMAIL_USER=mahishakannan2007@gmail.com
GMAIL_APP_PASSWORD=abcdabcdabcdabcd
CONTACT_TO=mahishakannan2007@gmail.com
SEND_AUTO_REPLY=true
```

4. Restart `npm run dev`. The terminal shows `Gmail delivery: configured ✔`.

Now every message arrives in your Gmail with the visitor as **Reply-To** (press Reply to answer them), and the visitor receives a "Thanks for reaching out" email. Every message is also backed up in `server/data/messages.json`.

> Never put your normal Gmail password here, and never commit `.env` (it's already in `.gitignore`).

## 3. Personalise

- **Photo:** add `client/public/images/mahisha-photo.jpg` (portrait). Until then an "MK" monogram shows.
- **Content:** edit `shared/profile.js` — add projects, certificates, skills. No other code changes needed.

## 4. Deploy free (one service: website + API)

**Render.com** (recommended)
1. Push this folder to a GitHub repo.
2. Render → New → **Web Service** → pick the repo.
3. Build command: `npm run render-build`
4. Start command: `npm start`
5. Environment variables: `NODE_ENV=production`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO`, `SEND_AUTO_REPLY=true`

Express serves the built React site and the API from the same address.

## 5. Useful commands

| Command | What it does |
|---|---|
| `npm run dev` | API + website with hot reload |
| `npm run build` | Production build of the website into `client/dist` |
| `npm start` | Serves the built site + API on port 5000 |
| `npm test` | Runs the backend API tests |

## API

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | Server status and whether Gmail is configured |
| GET | `/api/profile` | All portfolio content as JSON |
| POST | `/api/contact` | `{ name, email, subject?, message }` → validates, emails you, auto-replies, saves backup. Limited to 5 per 15 min per visitor |

## Project structure

```
mahisha-portfolio/
├── shared/profile.js        ← all your content
├── server/                  ← Express API
│   ├── src/app.js           routes, security, static hosting
│   ├── src/lib/mailer.js    Gmail (Nodemailer) + HTML email templates
│   ├── src/lib/validate.js  input validation
│   ├── src/lib/store.js     JSON message backup
│   └── test/api.test.js     API tests
└── client/                  ← React + Three.js + GSAP
    └── src/components/      Hero, CosmicScene (3D), About, Skills, Experience,
                             Projects, Certifications, Education, Services, Contact…
```
