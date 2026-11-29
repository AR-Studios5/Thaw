# Thaw ❄️➡️🌅

**Turn difficult conversations into meaningful, shared moments.**

Built for the **CSC Winter Sparkathon 2026**, **Thaw** helps people navigate emotionally heavy moments—comforting a grieving friend, offering a sincere apology, or working up the courage to confess feelings—through AI-assisted coaching and an interactive, sensory care link.

---

## ✨ How It Works

### 1. For the Sender: Instant Courage & Coaching
- **Messy Input → Clear Words:** Type any real-life situation (e.g., *"My friend's pet passed away"*, *"I broke a promise and need to apologize"*, or *"I want to ask out my crush"*).
- **3 Tailored Approaches:** Powered by Gemini Flash-Lite via a lightweight Cloudflare Worker proxy, Thaw generates three natural ways to express yourself (*Warm & Gentle*, *Short & Honest*, and *Light & Uplifting*) so you can send the message yourself with confidence.
- **1-Click Interactive Care Link:** Package your intention into a custom shareable URL (encoded cleanly in the URL hash—zero database friction) to send a guided emotional experience instead of a plain text wall.

### 2. For the Recipient: Cold Frost → Warm Sunset Reveal
When the recipient opens their custom link, Thaw guides them through a three-stage psychological transition:
1. **Winter Frost Sanctuary:** Opens in a calm, ice-white and cool-blue frosted liquid-glass interface that gently prepares them before revealing the message.
2. **The 6-Second Grounding Hold:** Instead of a standard "Open" button, the recipient presses and holds a frosted progress ring for **6 seconds**—a breathing-paced pause designed to lower stress and encourage genuine presence—accompanied by soft Web Audio API glass chimes.
3. **Warm Sunset Reveal:** At `6.0s`, the entire UI smoothly thaws from cold winter blue into a warm sunset cream and amber-orange theme, revealing the heartfelt message, care cards, and a **Situation-Aware AI Companion** pre-loaded with context so they can process their feelings or draft a reply without explaining the backstory from scratch.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Vanilla `HTML5`, `CSS3` (Liquid Glassmorphism + CSS custom property theme engine), and `JavaScript` (ES6+)
- **Audio & Animations:** HTML5 `<svg>` progress ring + native **Web Audio API** synthesized chimes (zero external audio dependencies)
- **Backend Proxy:** **Cloudflare Workers** (protects API keys via environment variables and enforces strict token budgets)
- **AI Model:** **Google Gemini Flash-Lite** (structured JSON output mode with automatic client-side fallback templates for 100% uptime)
- **Hosting & CI/CD:** GitHub → **Vercel** automatic deployments

---

## 🚀 Project Structure

```text
Thaw/
├── index.html      # Single-page app shell (Sender Studio + Recipient Sanctuary)
├── style.css       # Dual-theme design system ([data-theme="winter"] & [data-theme="sunset"])
├── app.js          # URL hash state encoder, 6s hold controller, Web Audio synth, API client
├── worker.js       # Cloudflare Worker serverless proxy for Gemini API
└── AGENTS.md       # Spec-driven development rules used during build
