# ShortsSaathi 🎬

**AI retention studio for Indian YouTube Shorts & Instagram Reels creators.**

ShortsSaathi turns one topic idea into a complete, ready-to-shoot Shorts plan in seconds: scroll-stopping hooks with predicted retention scores, a second-by-second 30-second script, titles, thumbnail text, a caption, scored hashtags, and the best IST posting window — generated with Google Gemini and tuned for Hindi / Hinglish / English creators.

> 🔗 **Live demo:** https://krishna81277.github.io/shortssaathi/
>
> 🛠️ Built with **Google AI Studio** + **Stitch** for the GDG BCET **"Build with Google AI Studio"** program (December 2026).

---

## ✨ Highlights

- **Premium 3D scroll entrance** — a scroll-driven Three.js opening: gold line icons drift in one by one, the name SHORTSSAATHI forms letter by letter, a jewellery-gold ring draws in, then the home page enters. Nothing auto-plays; scroll up rewinds.
- **Create Plan** — topic + niche + language → 3 scored hooks, timed 30s script, 3 title options, thumbnail text + generated thumbnail image, caption, scored hashtags, best posting time. Plan generation completes in ~5 seconds.
- **Hook Scores & Hook Takkar** — score any hook, or compare two hooks head-to-head.
- **Photo → Plan, Voiceover, Teleprompter, Series planner, Comment replies, Trend topics** — a full creator toolkit in one app.
- **YouTube channel connect** — real public channel stats, best posting window computed from your own upload hours vs views.
- **Direct YouTube upload** — build a vertical video from the plan and upload it without leaving the app.
- **Google login + cloud plans** — plans save per-user in Firestore (owner-only rules); guest mode keeps full functionality for judges.
- **Hinglish / English toggle + dark royal / light theme**, PWA installable, shareable plan links.

## 🧠 Architecture

- **Frontend:** React 19 + TypeScript + Tailwind CSS 4, hosted on GitHub Pages.
- **Backend:** Firebase (Google sign-in + Firestore) for per-user plans.
- **AI:** Google Gemini via a **server-side Apps Script proxy** — API keys live only in Script Properties, never in client code. The proxy enforces a model allowlist, per-minute rate limits and a daily quota cap.
- **Design:** Google Stitch (royal indigo + gold).

**Bug found & fixed during the build:** the first AI Studio version's Generate flow failed with a JSON parse/server error. The fix moved Gemini calls behind the secure proxy with defensive JSON parsing, retry and model fallback for transient 503s.

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (Royal Indigo & Gold) |
| 3D | Three.js (scroll entrance, phone mockup) |
| Auth + Data | Firebase Auth + Firestore |
| AI | Google Gemini (server-side Apps Script proxy) |
| Design | Google Stitch |
| App builder | Google AI Studio |

## 👤 Author

**Krishna Dwivedi** — B.Tech CSE-AI student & video editor
GitHub: [@krishna81277](https://github.com/krishna81277) · YouTube: [#dwivedi editz](https://youtube.com/@dwivedieditz)

Built for **GDG on Campus BCET — Build with Google AI Studio** (December 2026).
