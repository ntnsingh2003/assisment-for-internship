# DSI — AI Analytics Platform

> **Run Your Business With Conversation.** Ask questions in plain English, get instant AI-powered dashboards, reports, and shareable insights — powered by Google Gemini.

---

## 🚀 Quick Start

```bash
# 1. Clone and install
git clone <your-repo-url>
cd dsi-analytics
npm install

# 2. Set up environment variables
cp .env.example .env
# Edit .env and add your Gemini API key from https://aistudio.google.com/app/apikey

# 3. Run locally
npm run dev
```

---

## 🔑 Environment Variables

| Variable | Description |
|---|---|
| `VITE_GEMINI_API_KEY` | Your Google Gemini API key (required) |

Copy `.env.example` → `.env` and fill in your values. **Never commit `.env` to git.**

---

## 📦 Build for Production

```bash
npm run build      # outputs to /dist
npm run preview    # preview the production build locally
```

---

## ☁️ Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your repo
3. In **Environment Variables**, add `VITE_GEMINI_API_KEY`
4. Click **Deploy** — done!

`vercel.json` is already configured for SPA routing.

### Deploy to Netlify

1. Push your code to GitHub
2. Go to [netlify.com](https://netlify.com) → **Add new site** → Import from Git
3. Build command: `npm run build` · Publish directory: `dist`
4. In **Environment variables**, add `VITE_GEMINI_API_KEY`
5. Click **Deploy** — done!

`netlify.toml` and `public/_redirects` are already configured.

---

## ✨ Features

| Feature | Description |
|---|---|
| 💬 Conversational Analytics | Ask business questions in plain English |
| 📊 Instant Dashboards | AI-generated KPIs, charts, and tables in seconds |
| 📋 Auto Reports | Executive summaries, insights, and recommendations |
| 🔗 Shareable Links | Public live dashboard links — no login required |
| 🖨️ PDF Export | Print-ready report layout via browser print |

---

## 🛠️ Tech Stack

- **React 19** + **Vite 8**
- **Framer Motion** — animations
- **Recharts** — data visualization
- **React Router 7** — client-side routing
- **Google Gemini AI** — analytics generation
- **Heroicons** — icon library

---

## 📁 Project Structure

```
src/
├── api/          # Gemini API integration
├── components/
│   ├── chat/     # Chat UI components
│   ├── dashboard/# KPI cards, charts, data table
│   └── layout/   # Sidebar
├── context/      # DashboardContext (state management)
└── pages/        # LandingPage, MainDashboard, DashboardScreen, ReportScreen, etc.
```

---

*Powered by [Nitin Singh](https://github.com/ntnsingh2003) 
