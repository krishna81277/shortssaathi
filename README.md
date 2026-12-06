# ShortsSaathi 🎬

**AI retention studio for Indian YouTube Shorts & Instagram Reels creators.**

ShortsSaathi turns one topic idea into a complete, ready-to-shoot Shorts plan in seconds: scroll-stopping hooks with predicted retention scores, a second-by-second 30-second script, a caption, hashtags, and the best IST posting window — all generated with Google Gemini and tuned for Hindi / Hinglish / English creators.

> 🔗 **Live demo:** _TODO — add the public link here once deployed (GitHub Pages: `https://krishna81277.github.io/shortssaathi/`)_
>
> 🛠️ Built with **Google AI Studio** + **Stitch** for the GDG BCET **"Build with Google AI Studio"** program (December 2026).

---

## ✨ Features

- **Create Plan** — enter a topic, niche (Gaming / Comedy / Facts / Vlog / Education), language (Hindi / Hinglish / English) and platform (YT Shorts / IG Reels). Gemini returns:
  - **3 hook options** with archetype labels, a 0–100 retention score, predicted stay-rate and swipe-risk
  - A **timed 30-second script** (0–2s hook → payoff → loop ending)
  - A ready-to-post **caption** and **hashtags**
  - The **best posting window in IST** with the reasoning behind it
- **Hook Scores** — paste any hook line and get a score, a verdict, predicted stay %, swipe-risk %, a per-factor breakdown and concrete improvement tips. Weak hooks get flagged with fixes instead of false praise.
- **My Plans** — every generated plan is saved locally (localStorage), editable and deletable.
- **Posting Calendar** — schedule plans into weekly slots and track each slot's status (Drafting → Scripted → Ready to Upload).
- **Dashboard** — at-a-glance view of plans, hook tests and upcoming slots.
- **Royal Indigo & Gold UI** — glassmorphism cards, aurora background, a 3D phone mockup preview and animated gold score rings (design generated in Google Stitch).

## 🧠 How it works

The app calls the **Gemini API** (`@google/genai`) directly from the browser with structured JSON responses:

- `generatePlan()` — one structured prompt returns hooks + script + caption + hashtags + best posting time as typed JSON.
- `scoreHook()` — scores a single hook line with a factor breakdown and tips.
- Responses are parsed defensively (code-fence stripping + JSON validation) with automatic retry when the model is busy.

**Bug found & fixed during the build:** the first version's Generate flow failed with a JSON parse error because the AI Studio preview did not route `/api/*` calls to the bundled Express server. The fix moved Gemini calls client-side via `@google/genai` with the key supplied through AI Studio Secrets, and added retry/fallback handling for transient 503 responses.

## 🛠️ Tech stack

| Layer | Technology |
|---|---|
| UI | React 19 + TypeScript |
| Build | Vite 8 |
| Styling | Tailwind CSS 4 (Royal Indigo & Gold theme) |
| Animation | Motion (Framer Motion) |
| Icons | Lucide React |
| AI | Google Gemini via `@google/genai` |
| Design | Google Stitch |
| App builder | Google AI Studio |

## 🚀 Run locally

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Add your Gemini API key (free: https://aistudio.google.com/apikey)
cp .env.example .env.local
# then edit .env.local → GEMINI_API_KEY=your_key_here

# 3. Start the dev server
npm run dev
```

Open http://localhost:3000

### Production build

```bash
GEMINI_API_KEY=your_key_here npm run build
```

The static build is written to `docs/` (configured in `vite.config.ts` with a relative `base: './'`), so the repo can be served directly by **GitHub Pages** from the `docs/` folder on the `main` branch. `docs/404.html` is a copy of `index.html` so deep links fall back to the SPA.

> ⚠️ **API key note:** a purely static site embeds the key in the browser bundle. For a public deployment, use a **referrer-restricted** Gemini API key (restricted to your site's domain in Google AI Studio / Google Cloud Console) and never commit a real key to git — `.env.local` is git-ignored.

## 📁 Project structure

```
shortssaathi/
├── design/                  # Stitch design exports (HTML screens + prompt)
├── docs/                    # Production build served by GitHub Pages
├── src/
│   ├── components/          # Dashboard, Create Plan, Hook Scores, My Plans,
│   │                        # Posting Calendar, 3D phone, score rings, …
│   ├── data/                # Seed plans
│   ├── hooks/               # useShortsStore (localStorage state)
│   ├── services/            # geminiService.ts (Gemini API calls)
│   ├── App.tsx
│   ├── main.tsx
│   ├── index.css            # Tailwind 4 theme (Royal Indigo & Gold)
│   └── types.ts
├── index.html
├── vite.config.ts
├── .env.example
└── package.json
```

## 👤 Author

**Krishna Dwivedi** — B.Tech CSE-AI student & video editor
GitHub: [@krishna81277](https://github.com/krishna81277) · YouTube: [#dwivedi editz](https://youtube.com/@dwivedieditz)

Built for **GDG on Campus BCET — Build with Google AI Studio** (December 2026). Design in Stitch, app built and iterated in Google AI Studio.
