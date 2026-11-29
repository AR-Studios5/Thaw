# thaw. ❄️➡️🌅

**Turn heavy, hard-to-say moments into calm, shared human experiences.**

🔗 **Live App:** [https://thaw-amber.vercel.app/](https://thaw-amber.vercel.app/)  
🏆 **Built for:** CSC Winter Sparkathon 2026

---

## ✨ What Is `thaw.`?

Some of the most important things we ever need to say—comforting a friend who lost a pet, offering a sincere apology, expressing gratitude, or telling a crush how we feel—get stuck in drafts because a plain text message feels too abrupt, awkward, or overwhelming.

**`thaw.`** transforms a single message into a **two-sided, psychology-informed sensory journey**:

1. **For the Sender (Calm, Unhurried Creation):**
   - **Minimalist Entry:** A distraction-free winter frost space with rotating gentle prompts (*"Comfort a friend..."*, *"Ask your crush out..."*, *"Say a warm sorry..."*).
   - **1-at-a-Time Adaptive Questions:** Instead of an overwhelming form, `thaw.` asks 5 short, situation-aware questions (4 quick taps + 1 optional personal detail) with smooth 60fps slide transitions.
   - **In-Person Grounding Loop:** While the custom space is crafted, a 3-card carousel offers practical, compassionate advice on how to show up face-to-face—paired with a pre-written native share sheet (`Web Share API`) and instant link copy.

2. **For the Recipient (Cold Frost → 6s Mindful Hold → Warm Sunset Deck):**
   - **Winter Frost Sanctuary:** Opens in a quiet ice-white and cool-blue liquid-glass screen (`backdrop-filter: blur(20px)`) letting them slow down before reading.
   - **6-Second Grounding Hold + Organic Hearth Flame:** Pressing and holding the `5.5s` breathing ring fills a circular progress stroke while an organic, 3-blob blurred **hearth-flame warmth field** (`72vmin`, GPU `requestAnimationFrame` interpolated) slowly rises around their finger and a `< 440Hz` low-pass filtered **Web Audio singing bowl** hums softly.
   - **Golden Bloom & 4-Card Keepsake Deck:** At `6.0s`, the flame surges into a soft golden veil, a `G4–B4–D5` major triad bell chord chimes, and the entire UI melts into a **Warm Sunset** palette (`#FFF8F1` cream & `#F97316` amber-orange)—revealing **4 distinct, situation-tailored liquid-glass cards** (e.g., guilt-releasing grief support for pet loss, or a zero-pressure invitation for a crush) plus a **1-click `1080×1350` PNG Keepsake download**.

---

## 🛠️ Tech Stack & Architecture

- **Frontend:** Pure Vanilla `HTML5`, `CSS3`, and `JavaScript` (ES6+) — zero frameworks, zero build bloat, engineered for instant mobile & desktop loading.
- **Motion & Design System:**
  - Dual CSS custom-property theme engine (`[data-theme="winter"]` ↔ `[data-theme="sunset"]`) with soft high-contrast ink (`#1E293B` / `#292524`).
  - GPU-composited (`transform` & `opacity` only) multi-blob flame field, `5.5s` physiological breathing pulse, and smart density auto-scaling (`data-fit="1" | "2"`) with readable font floors (`18px` headings / `13.5px` body) and `scrollTop = 0` resets.
- **Procedural Audio & Keepsake Export:**
  - Native **Web Audio API** synthesizer (real-time low-pass filtered singing bowl + harmonic glass-bell triad—zero external `.mp3` assets).
  - Native **HTML5 `<canvas>`** renderer that dynamically measures, wraps, and exports a high-resolution `1080×1350` Sunset Keepsake card as a downloadable PNG.
- **Zero-Database State & Creator Detection:**
  - Custom capsule data is compressed into UTF-8 safe Base64 URL hashes (`#thaw=...`), allowing instant, private link sharing with zero database latency or sign-up friction.
  - Lightweight `localStorage` fingerprinting (`thaw_created_v1`) detects if the viewer is the link's creator—showing discreet preview/share controls to the sender while keeping the recipient's view completely pure.
- **Serverless AI Backend:**
  - **Cloudflare Workers** edge proxy securing API credentials via encrypted environment secrets, paired with **Google Gemini Flash-Lite** structured JSON generation and deterministic client-side psychological fallbacks for 100% uptime.

---

## 📁 Project Structure

```text
Thaw/
├── index.html   # 6-screen semantic app shell + SVG progress ring + ambient layers
├── style.css    # Dual-theme liquid glassmorphism, 3-blob flame keyframes & auto-fit rules
├── app.js       # State machine, #thaw= Base64 codec, rAF hold engine, Web Audio & Canvas PNG
└── README.md    # Project overview, architecture & transparency disclosure
