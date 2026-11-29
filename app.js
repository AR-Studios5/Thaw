/* =====================================================================
   THAW — Live AI Build (Cloudflare Worker + Dynamic 4-Card Keepsake Deck)
   - 72vmin Organic 3-Blob Flame Field driven directly by rAF (0.22 -> 1.18 -> 2.8)
   - Singing-Bowl Web Audio (< 440Hz) + G-Major Triad Bell Resolve
   - Creator Preview Detection (localStorage) + Prewritten Native Share
   - Clean Form Reset on Refresh, Revisit, bfcache & Home Navigation
   - Zero AI Chat | Zero-DB #thaw= Hash | Multi-Card 1080x1350 PNG Export
   ===================================================================== */

const WORKER_URL = "https://thaw-api.wagervisualsff.workers.dev/";
const HOLD_MS = 6000;
const RING_CIRC = 2 * Math.PI * 76; // ~477.52
const CREATED_STORAGE_KEY = "thaw_created_v1";

/* ---------- Calm Rotating Placeholders (Screen 1) ---------- */
const PLACEHOLDERS = [
  "Comfort a friend...",
  "Ask your crush out...",
  "Say a warm sorry...",
  "Thank someone who helped..."
];

/* ---------- Gentle Local Fallback Scenarios (4 Quick Taps + 1 Light Optional Line) ---------- */
const SCENARIOS = {
  loss: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two?",
        options: ["Very close", "Good friends", "Drifted a bit", "Family"]
      },
      {
        type: "mcq",
        q: "What helps them most right now?",
        options: ["Quiet company", "A gentle check-in", "Space to breathe", "Remembering happy moments"]
      },
      {
        type: "mcq",
        q: "How should your words feel?",
        options: ["Soft & unhurried", "Warm & steady", "Simple & heartfelt"]
      },
      {
        type: "mcq",
        q: "Any small gesture you can offer?",
        options: ["Sit quietly with them", "Drop off a warm meal or chai", "Just send love today"]
      },
      {
        type: "text",
        optional: true,
        q: "Their pet's name or a tiny memory? (optional)",
        placeholder: "e.g. Bruno greeting everyone at the door"
      }
    ],
    tips: [
      {
        title: "Start with presence, not perfection.",
        body: "Sit beside them rather than across from them. A gentle \"I'm here\" carries more warmth than polished words."
      },
      {
        title: "Leave room for tears and quiet.",
        body: "You don't need to fix the ache or fill every silence. Letting them feel safe crying is already a huge gift."
      },
      {
        title: "Offer one small, specific help.",
        body: "Instead of \"let me know if you need anything,\" try \"I can drop off chai or sit with you for ten minutes.\""
      }
    ]
  },

  crush: {
    questions: [
      {
        type: "mcq",
        q: "How well do you know them?",
        options: ["Close friends", "Talk often", "Friendly acquaintance", "New spark"]
      },
      {
        type: "mcq",
        q: "What draws you to them most?",
        options: ["How easy it feels around them", "Their warmth & kindness", "Their laugh & energy", "The way they think"]
      },
      {
        type: "mcq",
        q: "Ideal low-pressure hangout?",
        options: ["Coffee & a slow walk", "Grabbing a bite together", "Dessert or sunset", "Keep it open to them"]
      },
      {
        type: "mcq",
        q: "Pick the tone of your ask.",
        options: ["Warm & sincere", "Calm & brave", "Light & natural"]
      },
      {
        type: "text",
        optional: true,
        q: "One small thing you really like about them? (optional)",
        placeholder: "e.g. How they remember tiny things people say"
      }
    ],
    tips: [
      {
        title: "Be warm, not rehearsed.",
        body: "A slightly nervous, genuine smile feels far more disarming than a practiced line."
      },
      {
        title: "Keep the invitation easy.",
        body: "Suggesting a simple plan removes awkward guesswork while leaving them room to answer comfortably."
      },
      {
        title: "Breathe through the pause.",
        body: "Surprise often looks like a few quiet seconds. Take one slow breath and let your honesty land."
      }
    ]
  },

  apology: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two?",
        options: ["Very close", "Good friends", "A bit tense lately", "Family"]
      },
      {
        type: "mcq",
        q: "What happened?",
        options: ["Broke a promise", "Said something hurtful", "Wasn't there when it mattered", "Went quiet too long"]
      },
      {
        type: "mcq",
        q: "How should this feel?",
        options: ["Warm & gentle", "Direct, no excuses", "Calm & patient"]
      },
      {
        type: "mcq",
        q: "What next step feels right?",
        options: ["Give them space first", "Talk when they're ready", "Show up more steadily"]
      },
      {
        type: "text",
        optional: true,
        q: "One simple thing you'll do better? (optional)",
        placeholder: "e.g. Listen before reacting, or leave blank"
      }
    ],
    tips: [
      {
        title: "Own the impact, skip the \"but.\"",
        body: "Name what happened clearly without defending your intent in the same breath. Simplicity rebuilds trust faster."
      },
      {
        title: "Leave room for quiet.",
        body: "They may need an hour or a day to exhale. Patience shows your apology is genuinely about them."
      },
      {
        title: "Let consistency finish the sentence.",
        body: "Keep your next small commitment calmly and quietly. Trust repairs through steady follow-through."
      }
    ]
  },

  gratitude: {
    questions: [
      {
        type: "mcq",
        q: "Who are they to you?",
        options: ["Close friend", "Family", "Mentor / teacher", "Someone kind"]
      },
      {
        type: "mcq",
        q: "How did they help?",
        options: ["Listened when I needed it", "Helped me figure something out", "Showed up unexpectedly", "Always has my back"]
      },
      {
        type: "mcq",
        q: "Pick the tone.",
        options: ["Warm & heartfelt", "Short & genuine", "Light & uplifting"]
      },
      {
        type: "mcq",
        q: "Want to add a small gesture?",
        options: ["Coffee / treat on me", "Catch up soon", "Just a warm thank-you"]
      },
      {
        type: "text",
        optional: true,
        q: "One thing about them you appreciate? (optional)",
        placeholder: "e.g. How calm they stay when I'm stressed"
      }
    ],
    tips: [
      {
        title: "Name the exact moment.",
        body: "People forget generic thanks, yet carry a specific memory of how they helped for years."
      },
      {
        title: "Don't rush past their modesty.",
        body: "If they say \"it was nothing,\" smile softly and answer \"it truly stayed with me.\""
      },
      {
        title: "Pair words with a small gesture.",
        body: "Their favorite warm drink or a quick check-in next week turns gratitude into a shared memory."
      }
    ]
  },

  general: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two?",
        options: ["Very close", "Good friends", "Drifted a little", "It's complicated"]
      },
      {
        type: "mcq",
        q: "What's your main hope here?",
        options: ["Comfort them", "Be honest gently", "Reconnect warmly", "Share appreciation"]
      },
      {
        type: "mcq",
        q: "Pick the tone.",
        options: ["Soft & gentle", "Short & honest", "Light & warm"]
      },
      {
        type: "mcq",
        q: "What pace feels right?",
        options: ["No rush to reply", "Talk when free", "Just leaving warmth"]
      },
      {
        type: "text",
        optional: true,
        q: "One small detail to weave in? (optional)",
        placeholder: "e.g. A shared joke or moment, or leave blank"
      }
    ],
    tips: [
      {
        title: "Start with presence, not perfection.",
        body: "Sit beside them rather than across from them. A gentle \"I'm here\" carries more warmth than polished words."
      },
      {
        title: "Leave room for quiet.",
        body: "You don't need to fill every pause or solve everything today. Let the conversation breathe."
      },
      {
        title: "Offer one small, specific step.",
        body: "A quiet walk, a warm drink, or checking in tomorrow grounds your words in steady care."
      }
    ]
  }
};

/* ---------- App State ---------- */
const state = {
  screenId: "screen-1",
  situation: "",
  scenarioKey: "general",
  senderName: "",
  recipientName: "",
  questions: [],
  qIndex: 0,
  answers: [],
  tips: [],
  tipIndex: 0,
  tipTimer: null,
  questionsPromise: null,
  capsule: null,
  shareUrl: "",
  currentEncoded: "",
  isCreatorPreview: false,

  isHolding: false,
  holdStart: 0,
  rafId: null,
  lastCuePhase: -1,
  thawed: false
};

/* ---------- DOM Elements ---------- */
const $ = (id) => document.getElementById(id);

const els = {
  brandBtn: $("brandBtn"),
  footerDots: document.querySelectorAll("#footerDots .step-dot"),
  toast: $("toast"),
  flameField: $("flameField"),
  thawVeil: $("thawVeil"),

  situationInput: $("situationInput"),
  typewriterOverlay: $("typewriterOverlay"),
  typewriterText: $("typewriterText"),
  s1ContinueBtn: $("s1ContinueBtn"),

  s2BackBtn: $("s2BackBtn"),
  senderNameInput: $("senderNameInput"),
  recipientNameInput: $("recipientNameInput"),
  s2ContinueBtn: $("s2ContinueBtn"),

  s3BackBtn: $("s3BackBtn"),
  qaSlideBody: $("qaSlideBody"),
  qaCounter: $("qaCounter"),
  qaQuestionTitle: $("qaQuestionTitle"),
  qaQuestionSub: $("qaQuestionSub"),
  qaAnswerArea: $("qaAnswerArea"),
  qaSkipBtn: $("qaSkipBtn"),
  qaNextBtn: $("qaNextBtn"),

  s4BackBtn: $("s4BackBtn"),
  readyTitle: $("readyTitle"),
  adviceSlide: $("adviceSlide"),
  adviceTitle: $("adviceTitle"),
  adviceBody: $("adviceBody"),
  adviceDots: document.querySelectorAll("#adviceDots .carousel-dot"),
  craftingPill: $("craftingPill"),
  craftingText: $("craftingText"),
  readyActions: $("readyActions"),
  s4ShareBtn: $("s4ShareBtn"),
  s4ShareLabel: $("s4ShareLabel"),
  copyLinkPill: $("copyLinkPill"),
  previewSpaceBtn: $("previewSpaceBtn"),

  sanctuaryTitle: $("sanctuaryTitle"),
  holdZone: $("holdZone"),
  holdRingBtn: $("holdRingBtn"),
  ringProgress: $("ringProgress"),
  holdLabel: $("holdLabel"),
  sanctuaryCue: $("sanctuaryCue"),
  s5CreatorDock: $("s5CreatorDock"),
  s5ShareBtn: $("s5ShareBtn"),
  s5ShareLabel: $("s5ShareLabel"),

  deckScrollRegion: $("deckScrollRegion"),
  revealFrom: $("revealFrom"),
  s6CreatorBar: $("s6CreatorBar"),
  s6CreatorLabel: $("s6CreatorLabel"),
  s6ShareBtn: $("s6ShareBtn"),
  s6ShareLabel: $("s6ShareLabel"),
  s6CopyBtn: $("s6CopyBtn"),
  cardDeck: $("cardDeck"),
  affirmationPills: document.querySelectorAll("#screen-6 .affirmation-pill"),
  saveKeepsakeBtn: $("saveKeepsakeBtn"),
  s6BottomShareBtn: $("s6BottomShareBtn"),
  s6BottomShareLabel: $("s6BottomShareLabel"),
  sendOwnBtn: $("sendOwnBtn")
};

/* =====================================================================
   CREATOR OWNERSHIP (localStorage) + PREWRITTEN NATIVE SHARE
   ===================================================================== */
function fingerprintEncoded(str) {
  let h1 = 2166136261;
  let h2 = 5381;
  for (let i = 0; i < str.length; i++) {
    const c = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 16777619);
    h2 = ((h2 << 5) + h2) ^ c;
  }
  return `${(h1 >>> 0).toString(36)}-${(h2 >>> 0).toString(36)}-${str.length}`;
}

function getCreatedFingerprints() {
  try {
    const raw = localStorage.getItem(CREATED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function markCapsuleAsCreated(encoded) {
  if (!encoded) return;
  try {
    const fp = fingerprintEncoded(encoded);
    const list = getCreatedFingerprints().filter((item) => item !== fp);
    list.unshift(fp);
    localStorage.setItem(CREATED_STORAGE_KEY, JSON.stringify(list.slice(0, 40)));
  } catch (_) {}
}

function isCreatorOfCapsule(encoded) {
  if (!encoded) return false;
  try {
    const fp = fingerprintEncoded(encoded);
    return getCreatedFingerprints().includes(fp);
  } catch (_) {
    return false;
  }
}

function buildPrewrittenShareMessage(capsule) {
  const rn = capsule?.rn || "hey";
  const k = capsule?.k || "general";

  if (k === "loss") {
    return `Hey ${rn}, I took a quiet moment to put something together for you. No rush to reply—open it whenever you have a calm minute.`;
  }
  if (k === "crush") {
    return `Hey ${rn}, I wanted to tell you something honestly without rushing it. Open this whenever you have a quiet minute.`;
  }
  if (k === "apology") {
    return `Hey ${rn}, I took a quiet moment to write something honest for you. No rush at all—open it whenever you feel ready.`;
  }
  if (k === "gratitude") {
    return `Hey ${rn}, I wanted to pause and leave a little thank-you for you. Open this when you have a quiet moment.`;
  }
  return `Hey ${rn}, I took a quiet moment to make this for you. Open it whenever you have a calm minute.`;
}

function getActiveShareUrl() {
  if (state.shareUrl) return state.shareUrl;
  const baseUrl = window.location.href.split("#")[0];
  if (state.currentEncoded) return `${baseUrl}#thaw=${state.currentEncoded}`;
  if (state.capsule) return `${baseUrl}#thaw=${encodeCapsule(state.capsule)}`;
  return window.location.href;
}

async function shareCurrentCapsule() {
  if (!state.capsule) return;
  const url = getActiveShareUrl();
  const rn = state.capsule.rn || "them";
  const intro = buildPrewrittenShareMessage(state.capsule);
  const fullMessage = `${intro}\n\n${url}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `For ${rn} — thaw.`,
        text: intro,
        url
      });
      return;
    } catch (err) {
      if (err && err.name === "AbortError") return;
    }
  }

  const ok = await copyToClipboard(fullMessage);
  showToast(ok ? "Message & link copied — ready to paste" : "Could not share right now");
}

async function copyCurrentLinkOnly() {
  const url = getActiveShareUrl();
  const ok = await copyToClipboard(url);
  showToast(ok ? "Link copied" : "Could not copy link");
}

function syncCreatorPreviewUI(capsule) {
  const showCreator = Boolean(state.isCreatorPreview && capsule);
  const rn = capsule?.rn || "them";

  els.s5CreatorDock.classList.toggle("is-hidden", !showCreator);
  els.s5ShareLabel.textContent = `Share with ${rn}`;

  els.s6CreatorBar.classList.toggle("is-hidden", !showCreator);
  els.s6CreatorLabel.textContent = `Previewing what ${rn} will see`;
  els.s6ShareLabel.textContent = "Share";

  els.s6BottomShareBtn.classList.toggle("is-hidden", !showCreator);
  els.s6BottomShareLabel.textContent = `Share with ${rn}`;
}

/* =====================================================================
   CLOUDFLARE WORKER API BRIDGE (With Timeout + Silent Local Fallback)
   ===================================================================== */
function isWorkerConfigured() {
  return WORKER_URL && WORKER_URL.startsWith("http") && !WORKER_URL.includes("PASTE_YOUR");
}

async function callWorker(payload, timeoutMs = 8500) {
  if (!isWorkerConfigured()) return null;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    return await res.json();
  } catch (_) {
    clearTimeout(timer);
    return null;
  }
}

/* =====================================================================
   RELAXING WEB AUDIO SOUNDSCAPE (< 440Hz Singing Bowl + Major Triad Bell)
   ===================================================================== */
const Soundscape = {
  ctx: null,
  bowlNodes: null,

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  },

  startSingingBowl() {
    this.unlock();
    if (!this.ctx) return;
    this.stopSingingBowl(0.06);

    const now = this.ctx.currentTime;
    const masterGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(220, now);
    filter.frequency.exponentialRampToValueAtTime(420, now + 6.0);
    filter.Q.value = 1.2;

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.062, now + 5.6);

    const osc1 = this.ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(146.83, now);
    osc1.frequency.exponentialRampToValueAtTime(196.0, now + 6.0);

    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(220.0, now);
    osc2.frequency.exponentialRampToValueAtTime(293.66, now + 6.0);

    const osc3 = this.ctx.createOscillator();
    osc3.type = "triangle";
    osc3.frequency.setValueAtTime(293.66, now);
    osc3.frequency.exponentialRampToValueAtTime(392.0, now + 6.0);

    const g1 = this.ctx.createGain(); g1.gain.value = 0.54;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.34;
    const g3 = this.ctx.createGain(); g3.gain.value = 0.12;

    osc1.connect(g1); g1.connect(filter);
    osc2.connect(g2); g2.connect(filter);
    osc3.connect(g3); g3.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    this.bowlNodes = { masterGain, oscs: [osc1, osc2, osc3] };
  },

  stopSingingBowl(fadeSec = 0.28) {
    if (!this.bowlNodes || !this.ctx) return;
    const { masterGain, oscs } = this.bowlNodes;
    this.bowlNodes = null;

    const now = this.ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      oscs.forEach((o) => {
        try { o.stop(now + fadeSec + 0.05); } catch (_) {}
      });
    } catch (_) {}
  },

  bellNote(freq, dur = 2.9, vol = 0.058, delay = 0) {
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const partial = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const pGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    partial.type = "sine";
    partial.frequency.setValueAtTime(freq * 2, now);
    pGain.gain.setValueAtTime(0.11, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    partial.connect(pGain);
    pGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    partial.start(now);
    osc.stop(now + dur + 0.06);
    partial.stop(now + dur + 0.06);
  },

  playMajorTriadResolve() {
    this.stopSingingBowl(0.32);
    const triad = [392.0, 493.88, 587.33]; // G4 - B4 - D5
    triad.forEach((freq, idx) => {
      this.bellNote(freq, 3.0, idx === 0 ? 0.064 : 0.05, idx * 0.075);
    });
  }
};

/* ---------- UTF-8 Safe Base64 URL Hash Encoding ---------- */
function encodeCapsule(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let bin = "";
  bytes.forEach((b) => { bin += String.fromCharCode(b); });
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function decodeCapsule(str) {
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  const bin = atob(b64);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function normalizeCards(rawCards) {
  if (!Array.isArray(rawCards)) return null;
  const cleaned = rawCards
    .map((item) => {
      if (Array.isArray(item) && item.length >= 3) {
        return {
          tag: String(item[0] || "").trim(),
          title: String(item[1] || "").trim(),
          body: String(item[2] || "").trim()
        };
      }
      if (item && typeof item === "object") {
        return {
          tag: String(item.tag || "").trim(),
          title: String(item.title || "").trim(),
          body: String(item.body || "").trim()
        };
      }
      return null;
    })
    .filter((c) => c && c.title && c.body);

  return cleaned.length >= 4 ? cleaned.slice(0, 4) : null;
}

/* ---------- Utilities, Form Reset, Auto-Fit & Always-Top Scroll ---------- */
let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2300);
}

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch (_) {}
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.focus();
  ta.select();
  let ok = false;
  try { ok = document.execCommand("copy"); } catch (_) {}
  document.body.removeChild(ta);
  return ok;
}

function clearFormInputs() {
  els.situationInput.value = "";
  els.senderNameInput.value = "";
  els.recipientNameInput.value = "";
  els.qaAnswerArea.innerHTML = "";
  syncPlaceholderVisibility();
}

function resetSenderFlow() {
  clearFormInputs();
  stopAdviceLoop();
  cancelHold(true);

  state.situation = "";
  state.scenarioKey = "general";
  state.senderName = "";
  state.recipientName = "";
  state.questions = [];
  state.qIndex = 0;
  state.answers = [];
  state.tips = [];
  state.tipIndex = 0;
  state.questionsPromise = null;
  state.capsule = null;
  state.shareUrl = "";
  state.currentEncoded = "";
  state.isCreatorPreview = false;
  state.thawed = false;

  els.s2ContinueBtn.disabled = false;
  syncCreatorPreviewUI(null);
}

function setTheme(name) {
  document.documentElement.dataset.theme = name;
}

function resetScrollPosition(screenEl) {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (screenEl) {
    screenEl.scrollTop = 0;
    const deckScroll = screenEl.querySelector(".deck-scroll-region");
    if (deckScroll) deckScroll.scrollTop = 0;
  }
}

function fitScreenContent(screenEl) {
  if (!screenEl) return;
  const autoFitIds = ["screen-1", "screen-2", "screen-3", "screen-4", "screen-5"];
  if (!autoFitIds.includes(screenEl.id)) {
    resetScrollPosition(screenEl);
    return;
  }

  delete screenEl.dataset.fit;

  if (screenEl.scrollHeight > screenEl.clientHeight + 2) {
    screenEl.dataset.fit = "1";
  }
  if (screenEl.scrollHeight > screenEl.clientHeight + 2) {
    screenEl.dataset.fit = "2";
  }

  resetScrollPosition(screenEl);
}

function goToScreen(id) {
  document.querySelectorAll(".screen").forEach((el) => {
    el.classList.toggle("is-active", el.id === id);
  });
  state.screenId = id;

  const target = $(id);
  const step = Number(target.dataset.step || 0);
  els.footerDots.forEach((dot, idx) => {
    dot.classList.toggle("is-active", idx === step);
  });

  if (id !== "screen-4") stopAdviceLoop();
  if (id !== "screen-5") cancelHold(true);

  resetScrollPosition(target);
  requestAnimationFrame(() => fitScreenContent(target));
}

/* ---------- Rotating Calm Typewriter Placeholders (Screen 1) ---------- */
function startTypewriter() {
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function tick() {
    const phrase = PLACEHOLDERS[phraseIdx];
    if (!deleting) {
      charIdx++;
      els.typewriterText.textContent = phrase.slice(0, charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 62);
    } else {
      charIdx--;
      els.typewriterText.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % PLACEHOLDERS.length;
        setTimeout(tick, 360);
        return;
      }
      setTimeout(tick, 34);
    }
  }
  tick();
}

function syncPlaceholderVisibility() {
  els.typewriterOverlay.classList.toggle("is-hidden-soft", els.situationInput.value.length > 0);
}

/* ---------- Scenario Detection & Dynamic Human Fallback Generator ---------- */
function detectScenario(text) {
  const t = text.toLowerCase();
  if (/(pet|dog|cat|puppy|kitten|bird|rabbit|passed away|died|loss|grief|funeral|lost my|lost their)/.test(t)) return "loss";
  if (/(crush|ask .* out|ask out|date|feelings for|confess|like them)/.test(t)) return "crush";
  if (/(apolog|sorry|broke|promise|messed up|forgive|hurt them|let .* down)/.test(t)) return "apology";
  if (/(thank|grateful|helped|appreciate|mentor|saved me)/.test(t)) return "gratitude";
  return "general";
}

function lowerFirst(str) {
  if (!str) return "";
  if (/^[A-Z][a-z]/.test(str) && !/^(I|I'm|I've|I'll)\b/.test(str)) {
    return str.charAt(0).toLowerCase() + str.slice(1);
  }
  return str;
}

function extractPetNoun(situation, detail) {
  const cleanDetail = (detail || "").trim().replace(/[.!?]+$/, "");
  if (cleanDetail && cleanDetail.split(/\s+/).length <= 2) {
    return cleanDetail;
  }
  const namedMatch = (situation || "").match(/\b(?:dog|cat|puppy|kitten|pet|bird|bunny)\s+([A-Z][a-zA-Z]{1,18})\b/);
  if (namedMatch) return namedMatch[1];
  if (/\bdog|puppy\b/i.test(situation)) return "your dog";
  if (/\bcat|kitten\b/i.test(situation)) return "your cat";
  return "your companion";
}

function craftFallbackCards(sender, recipient, scenarioKey, answers, situation = "") {
  const textAns = (answers || [])
    .filter((a) => a && a.type === "text" && a.value && a.value.trim())
    .map((a) => a.value.trim().replace(/[.!?]+$/, ""))[0] || "";

  const mcqs = (answers || [])
    .filter((a) => a && a.type === "mcq" && a.value && a.value.trim())
    .map((a) => a.value.trim());

  const ans0 = mcqs[0] || "";
  const ans1 = mcqs[1] || "";
  const ans3 = mcqs[3] || "";

  if (scenarioKey === "loss") {
    const companion = extractPetNoun(situation, textAns);
    const hasMemory = textAns && textAns.split(/\s+/).length > 2;

    let offerLine = `Whenever you want to talk, sit in silence, or just ignore your phone, I'm right here.`;
    if (/meal|chai|food/i.test(ans3)) {
      offerLine = `Don't worry about replying—I'd love to drop off something warm or chai whenever you feel up to it, even just at the door.`;
    } else if (/sit quietly/i.test(ans3)) {
      offerLine = `If the house feels too quiet later, say the word and I'll come sit beside you—we don't even have to talk.`;
    } else if (/space/i.test(ans1)) {
      offerLine = `Take all the quiet room you need today—no need to text back until your shoulders feel a little less heavy.`;
    }

    const memorySentence = hasMemory
      ? `Thinking about ${lowerFirst(textAns)} says everything about how happy that little life was with you.`
      : `${companion === "your companion" ? "They" : companion} got to spend every ordinary day feeling safe, warm, and deeply wanted by you.`;

    return [
      {
        tag: `For ${recipient}`,
        title: "The quiet feels too loud today",
        body: `${recipient}, losing ${companion} leaves a real, heavy stillness in the middle of an ordinary day. Nobody expects you to hold it together or act fine—the rooms feel emptier because that bond was completely real.`
      },
      {
        tag: "Let It Out",
        title: "Cry until your chest softens",
        body: `Please don't swallow your tears or rush past them. Let yourself cry as long as your body needs until that tight ache eases a little—${companion} is resting softly now, warm and completely free of any pain.`
      },
      {
        tag: "Let Go of the Weight",
        title: "You gave them a good life",
        body: `If any tiny part of your mind is replaying what-ifs, set that down gently. Nothing lives forever, and this was never your fault. ${memorySentence}`
      },
      {
        tag: "Right Here",
        title: "Love stays where it lived",
        body: `“The smallest footsteps leave the warmest marks on a home.” ${offerLine}`
      }
    ];
  }

  if (scenarioKey === "crush") {
    const closenessNote = /close friends/i.test(ans0)
      ? `I value our friendship way too much to play games, so I wanted to just tell you straight.`
      : /talk often/i.test(ans0)
      ? `Our conversations have quietly become the easiest part of my day.`
      : `Even from the moments we've shared so far, something about you really stuck with me.`;

    const drawLine = textAns
      ? `Honestly, ${lowerFirst(textAns)} is one of those small things about you that makes me smile without trying.`
      : ans1
      ? `It's ${lowerFirst(ans1)}—the kind of warmth you notice right away and don't forget.`
      : `There's something genuinely steady and real about the way you carry yourself.`;

    const ans2 = mcqs[2] || "";
    const hangoutPhrase = ans2 && !/open/i.test(ans2)
      ? `maybe ${lowerFirst(ans2)}`
      : `whatever sounds easy and unhurried to you`;

    return [
      {
        tag: "Honest Note",
        title: `What caught my attention, ${recipient}`,
        body: `${closenessNote} ${drawLine}`
      },
      {
        tag: "No Pretending",
        title: "How easy it feels around you",
        body: `Being around you doesn't feel loud or forced—it just feels noticeably lighter. You're the person I actually look forward to seeing when a week gets busy.`
      },
      {
        tag: "Worth Saying",
        title: "Taking a quiet chance",
        body: `“The best starts are rarely dramatic—they're just two people being honest before the moment passes.”`
      },
      {
        tag: "Zero Pressure",
        title: "Just one simple question",
        body: `Would you want to spend a little time together sometime soon—${hangoutPhrase}? Take your time answering, ${recipient}. Whatever feels comfortable to you is genuinely okay with me.`
      }
    ];
  }

  if (scenarioKey === "apology") {
    const whatLine = ans1
      ? `When I ${lowerFirst(ans1)}, I let you down—and you shouldn't have had to deal with that from me.`
      : `I handled things badly and hurt your trust, and I don't want to brush past that.`;

    const repairLine = textAns
      ? `What I'm holding myself to now is simple: ${lowerFirst(textAns)}.`
      : ans3
      ? `Right now, I want to ${lowerFirst(ans3)} instead of asking you to move on quickly.`
      : `I'd rather earn things back slowly through how I act than ask you to just take my word for it.`;

    return [
      {
        tag: "No Excuses",
        title: `I owe you this straight, ${recipient}`,
        body: `${whatLine} I'm not writing this to defend myself or slip a "but" into the middle of it—I was wrong, and I'm genuinely sorry.`
      },
      {
        tag: "Your Pace",
        title: "You don't owe me a quick fix",
        body: `You're allowed to still feel frustrated or need quiet before we talk. ${repairLine}`
      },
      {
        tag: "Moving Forward",
        title: "Trust rebuilds in small steps",
        body: `“A real apology doesn't try to rewrite yesterday—it changes how carefully you show up tomorrow.”`
      },
      {
        tag: "No Rush",
        title: "Whenever you feel ready",
        body: `Take whatever space feels right, ${recipient}. When you want to talk—or even if you just want me to listen—I'm here without pushing.`
      }
    ];
  }

  if (scenarioKey === "gratitude") {
    const helpLine = ans1
      ? `The way you ${lowerFirst(ans1)} made a bigger difference than I probably showed in the moment.`
      : `Showing up the way you did stayed with me long after that day passed.`;

    const detailLine = textAns
      ? `I really admire ${lowerFirst(textAns)}—it's rare to be around someone like that.`
      : `People move fast and forget to say thank you properly, and I didn't want to let this slip by.`;

    const gestureLine = /coffee|treat/i.test(ans3)
      ? `Next time we meet, coffee or a treat is completely on me.`
      : /catch up/i.test(ans3)
      ? `Let's catch up properly soon—no rush, just whenever your week slows down.`
      : `No need to even reply—I just wanted you to open something warm today.`;

    return [
      {
        tag: "Not Forgotten",
        title: `Thank you properly, ${recipient}`,
        body: `${helpLine} ${detailLine}`
      },
      {
        tag: "Why It Mattered",
        title: "Don't shrug this one off",
        body: `If you're about to say "it was nothing," please don't. Having someone steady like you around genuinely changed how heavy that stretch felt.`
      },
      {
        tag: "Worth Keeping",
        title: "Kindness lingers",
        body: `“Quiet generosity rarely makes noise, yet people remember it for years.”`
      },
      {
        tag: "With Warmth",
        title: "Glad you're in my corner",
        body: `I'm genuinely grateful to know you, ${recipient}. ${gestureLine}`
      }
    ];
  }

  const contextHint = textAns
    ? `Thinking about ${lowerFirst(textAns)} is part of why I wanted to reach out calmly.`
    : situation
    ? `I've been thinking quietly about what's been going on, and I didn't want to leave these words unsaid.`
    : `I wanted to slow down and leave something honest for you without the noise of a regular text.`;

  const paceNote = /no rush/i.test(ans3)
    ? `Zero rush to reply—read this whenever you have a quiet minute.`
    : /talk when free/i.test(ans3)
    ? `Whenever your week frees up and you feel like talking, I'd really like that.`
    : `Take a slow breath and carry this little bit of warmth with you today.`;

  return [
    {
      tag: `For ${recipient}`,
      title: "Wanted to say this calmly",
      body: `${recipient}, ${contextHint} ${ans0 ? `Since we're ${lowerFirst(ans0)}, ` : ""}I wanted my words to feel unhurried and real.`
    },
    {
      tag: "Unforced",
      title: "Room to breathe",
      body: `You don't need to have everything figured out or respond on a schedule. Sometimes it simply helps knowing someone paused their day because they care about how you're doing.`
    },
    {
      tag: "A Quiet Truth",
      title: "Small honesty goes far",
      body: `“A few unhurried, honest words can soften a whole week.”`
    },
    {
      tag: "In Your Corner",
      title: "No weight attached",
      body: `${paceNote} I'm right here whenever you want to reach back out, ${recipient}.`
    }
  ];
}

function getSignoffLabel(scenarioKey) {
  if (scenarioKey === "crush") return "With genuine warmth,";
  if (scenarioKey === "apology") return "Sincerely,";
  if (scenarioKey === "gratitude") return "With real gratitude,";
  return "Always in your corner,";
}

function isQuoteCard(scenarioKey, cardIdx) {
  if (scenarioKey === "loss") return cardIdx === 3;
  return cardIdx === 2;
}

/* ---------- Screen 3: Gentle 1-at-a-Time Sliding Questions ---------- */
function renderQuestion(direction = "none") {
  const qObj = state.questions[state.qIndex];
  const saved = state.answers[state.qIndex]?.value || "";
  const isLast = state.qIndex === state.questions.length - 1;
  const isOptional = Boolean(qObj.optional || qObj.type === "text");

  const applyContent = () => {
    els.qaCounter.textContent = `${state.qIndex + 1} of ${state.questions.length}`;
    els.qaQuestionTitle.textContent = qObj.q;
    els.qaQuestionSub.textContent = isOptional
      ? "Totally optional—one light detail, or skip right ahead."
      : "No right answer—just tap what feels closest.";

    els.qaSkipBtn.classList.toggle("is-hidden", !isOptional);
    els.qaNextBtn.innerHTML = isLast
      ? `Create space <span aria-hidden="true">→</span>`
      : `Continue <span aria-hidden="true">→</span>`;

    els.qaAnswerArea.innerHTML = "";

    if (qObj.type === "mcq" && Array.isArray(qObj.options)) {
      qObj.options.forEach((optText, oi) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mcq-option${saved === optText ? " is-selected" : ""}`;
        btn.style.setProperty("--oi", String(oi));
        btn.innerHTML = `
          <span></span>
          <span class="mcq-radio" aria-hidden="true">${saved === optText ? "✓" : ""}</span>
        `;
        btn.querySelector("span").textContent = optText;

        btn.addEventListener("click", () => {
          state.answers[state.qIndex] = { q: qObj.q, type: "mcq", value: optText };
          els.qaAnswerArea.querySelectorAll(".mcq-option").forEach((b) => {
            const active = b === btn;
            b.classList.toggle("is-selected", active);
            b.querySelector(".mcq-radio").textContent = active ? "✓" : "";
          });
        });

        els.qaAnswerArea.appendChild(btn);
      });
    } else {
      const input = document.createElement("input");
      input.type = "text";
      input.className = "soft-input";
      input.autocomplete = "off";
      input.maxLength = 100;
      input.placeholder = qObj.placeholder || "One short thought, or leave blank...";
      input.value = saved;
      input.addEventListener("input", () => {
        state.answers[state.qIndex] = { q: qObj.q, type: "text", value: input.value };
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          handleQaNext();
        }
      });
      els.qaAnswerArea.appendChild(input);
    }

    resetScrollPosition($("screen-3"));
    fitScreenContent($("screen-3"));
  };

  if (direction === "none") {
    applyContent();
    return;
  }

  const outClass = direction === "forward" ? "slide-out-left" : "slide-out-right";
  const prepClass = direction === "forward" ? "prep-right" : "prep-left";

  els.qaSlideBody.classList.add(outClass);
  setTimeout(() => {
    applyContent();
    els.qaSlideBody.classList.remove(outClass);
    els.qaSlideBody.classList.add(prepClass);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        els.qaSlideBody.classList.remove(prepClass);
        fitScreenContent($("screen-3"));
      });
    });
  }, 210);
}

function handleQaNext(forceSkip = false) {
  const qObj = state.questions[state.qIndex];
  const current = state.answers[state.qIndex]?.value?.trim() || "";

  if (!forceSkip && qObj.type === "mcq" && !current) {
    showToast("Tap the option that feels closest.");
    return;
  }

  if (forceSkip) {
    state.answers[state.qIndex] = { q: qObj.q, type: qObj.type, value: "" };
  }

  if (state.qIndex < state.questions.length - 1) {
    state.qIndex++;
    renderQuestion("forward");
  } else {
    openScreen4();
  }
}

/* ---------- Screen 4: Grounding Carousel + Live Gemini 4-Card Generation ---------- */
function renderAdviceTip(idx) {
  state.tipIndex = idx % state.tips.length;
  const tip = state.tips[state.tipIndex];

  els.adviceSlide.classList.add("is-swapping");
  setTimeout(() => {
    els.adviceTitle.textContent = tip.title;
    els.adviceBody.textContent = tip.body;
    els.adviceSlide.classList.remove("is-swapping");
  }, 170);

  els.adviceDots.forEach((dot, i) => {
    dot.classList.toggle("is-active", i === state.tipIndex);
  });
}

function startAdviceLoop() {
  stopAdviceLoop();
  state.tipIndex = 0;
  const first = state.tips[0];
  els.adviceTitle.textContent = first.title;
  els.adviceBody.textContent = first.body;
  els.adviceDots.forEach((d, i) => d.classList.toggle("is-active", i === 0));

  state.tipTimer = setInterval(() => {
    renderAdviceTip((state.tipIndex + 1) % state.tips.length);
  }, 4400);
}

function stopAdviceLoop() {
  clearInterval(state.tipTimer);
}

async function openScreen4() {
  const rn = state.recipientName;
  const sn = state.senderName;
  const compactAnswers = state.answers
    .filter((a) => a && a.value && a.value.trim())
    .map((a) => `${a.q}: ${a.value.trim()}`);

  els.readyTitle.textContent = `A little warmth, ready for ${rn}.`;
  els.craftingText.textContent = `Crafting ${rn}'s space...`;
  els.s4ShareLabel.textContent = `Share with ${rn}`;
  els.craftingPill.classList.remove("is-hidden");
  els.readyActions.classList.add("is-hidden");

  goToScreen("screen-4");
  startAdviceLoop();

  // Wait at least 2.4s so the sender reads the calming face-to-face advice while Gemini crafts the 4 cards
  const minDelay = new Promise((r) => setTimeout(r, 2400));
  const aiResult = await callWorker({
    action: "cards",
    senderName: sn,
    recipientName: rn,
    scenarioKey: state.scenarioKey,
    situation: state.situation,
    answers: compactAnswers
  }, 8500);
  await minDelay;

  const aiCards = aiResult ? normalizeCards(aiResult.cards) : null;
  const finalCards = aiCards || craftFallbackCards(sn, rn, state.scenarioKey, state.answers, state.situation);

  // Compact tuple array `d` inside #thaw= keeps URLs tidy with zero database
  state.capsule = {
    sn,
    rn,
    k: state.scenarioKey,
    d: finalCards.map((c) => [c.tag, c.title, c.body])
  };

  const encoded = encodeCapsule(state.capsule);
  const baseUrl = window.location.href.split("#")[0];
  state.currentEncoded = encoded;
  state.shareUrl = `${baseUrl}#thaw=${encoded}`;
  state.isCreatorPreview = true;

  // Remember in localStorage that this device created this capsule
  markCapsuleAsCreated(encoded);

  if (state.screenId === "screen-4") {
    els.craftingPill.classList.add("is-hidden");
    els.readyActions.classList.remove("is-hidden");
    fitScreenContent($("screen-4"));
  }
}

/* =====================================================================
   SCREEN 5: 72vmin ORGANIC HEARTH FLAME (rAF 0.22 -> 1.18 -> 2.8 BLOOM)
   ===================================================================== */
function positionFlameBehindButton() {
  const rect = els.holdRingBtn.getBoundingClientRect();
  if (rect.width > 0) {
    els.flameField.style.setProperty("--flame-x", `${rect.left + rect.width / 2}px`);
    els.flameField.style.setProperty("--flame-y", `${rect.top + rect.height / 2}px`);
  }
}

function resetFlameField(animated = false) {
  els.flameField.classList.remove("is-holding", "is-blooming");
  els.flameField.classList.toggle("is-resetting", animated);
  els.flameField.style.transform = "translate3d(-50%, -50%, 0) scale(0.22)";
  els.flameField.style.opacity = "0";
}

function crossfadeSanctuaryCue(nextText) {
  if (els.sanctuaryCue.textContent === nextText) return;
  els.sanctuaryCue.classList.add("is-swapping");
  setTimeout(() => {
    els.sanctuaryCue.textContent = nextText;
    els.sanctuaryCue.classList.remove("is-swapping");
  }, 160);
}

function openSanctuary(capsule, encodedHash = "") {
  const encoded = encodedHash || encodeCapsule(capsule);
  const baseUrl = window.location.href.split("#")[0];

  state.capsule = capsule;
  state.currentEncoded = encoded;
  state.shareUrl = `${baseUrl}#thaw=${encoded}`;
  state.isCreatorPreview = isCreatorOfCapsule(encoded);
  state.thawed = false;
  state.lastCuePhase = -1;

  setTheme("winter");
  resetFlameField(false);
  els.thawVeil.classList.remove("is-blooming");

  els.sanctuaryTitle.textContent = `${capsule.sn} took a quiet moment to make this for you, ${capsule.rn}.`;
  setRingProgress(0);
  els.holdLabel.innerHTML = "Press &amp; hold<br/>for 6s";
  els.sanctuaryCue.textContent = "Hold steady to let the warmth in.";
  syncCreatorPreviewUI(capsule);

  goToScreen("screen-5");
  requestAnimationFrame(positionFlameBehindButton);
}

function setRingProgress(frac) {
  const clamped = Math.max(0, Math.min(1, frac));
  els.ringProgress.style.opacity = clamped > 0 ? "1" : "0";
  els.ringProgress.style.strokeDashoffset = String(RING_CIRC * (1 - clamped));
}

function startHold(e) {
  if (state.thawed || state.isHolding) return;
  if (e && e.cancelable) e.preventDefault();

  positionFlameBehindButton();
  els.flameField.classList.remove("is-resetting", "is-blooming");
  els.flameField.classList.add("is-holding");

  // Immediate tactile warmth spark on frame 0
  els.flameField.style.transform = "translate3d(-50%, -50%, 0) scale(0.22)";
  els.flameField.style.opacity = "0.12";

  state.isHolding = true;
  state.holdStart = performance.now();
  state.lastCuePhase = -1;
  els.holdRingBtn.classList.add("is-holding");
  els.holdZone.classList.add("is-holding");

  Soundscape.startSingingBowl();
  tickHold();
}

function tickHold() {
  if (!state.isHolding) return;
  const elapsed = performance.now() - state.holdStart;
  const p = Math.min(1, elapsed / HOLD_MS);
  const remaining = Math.max(0, (HOLD_MS - elapsed) / 1000);

  setRingProgress(p);
  els.holdLabel.innerHTML = `${remaining.toFixed(1)}s<span class="hold-sub-cue">breathing</span>`;

  // Smooth rAF interpolation: 0.0s (scale 0.22, opacity 0.12) -> 5.95s (scale 1.18, opacity 0.78)
  const buildP = Math.min(1, elapsed / 5950);
  const flameScale = 0.22 + buildP * (1.18 - 0.22);
  const flameOpacity = 0.12 + buildP * (0.78 - 0.12);
  const flameRiseY = -50 - buildP * 4.5;
  els.flameField.style.transform = `translate3d(-50%, ${flameRiseY.toFixed(2)}%, 0) scale(${flameScale.toFixed(4)})`;
  els.flameField.style.opacity = flameOpacity.toFixed(3);

  const cuePhase = elapsed < 2000 ? 0 : elapsed < 4000 ? 1 : 2;
  if (cuePhase !== state.lastCuePhase) {
    state.lastCuePhase = cuePhase;
    const cues = [
      "Hold steady... let the rush slow down",
      "Take one slow breath...",
      "Almost there..."
    ];
    crossfadeSanctuaryCue(cues[cuePhase]);
  }

  if (p >= 1) {
    completeHold();
    return;
  }

  state.rafId = requestAnimationFrame(tickHold);
}

function cancelHold(silent = false) {
  if (!state.isHolding && !silent) return;
  state.isHolding = false;
  cancelAnimationFrame(state.rafId);
  els.holdRingBtn.classList.remove("is-holding");
  els.holdZone.classList.remove("is-holding");

  Soundscape.stopSingingBowl(0.3);

  if (!state.thawed) {
    setRingProgress(0);
    resetFlameField(!silent);
    els.holdLabel.innerHTML = "Press &amp; hold<br/>for 6s";
    els.sanctuaryCue.classList.remove("is-swapping");
    els.sanctuaryCue.textContent = silent
      ? "Hold steady to let the warmth in."
      : "Keep holding gently for 6 seconds to open.";
  }
}

function completeHold() {
  state.isHolding = false;
  state.thawed = true;
  cancelAnimationFrame(state.rafId);
  els.holdRingBtn.classList.remove("is-holding");
  els.holdZone.classList.remove("is-holding");

  setRingProgress(1);
  els.holdLabel.textContent = "Warm";

  // Release rAF lock & trigger full 100% surge (scale 2.8, opacity 1) + 0.75s golden veil
  els.flameField.classList.remove("is-holding");
  void els.flameField.offsetWidth;
  els.flameField.classList.add("is-blooming");
  Soundscape.playMajorTriadResolve();

  els.thawVeil.classList.remove("is-blooming");
  void els.thawVeil.offsetWidth;
  els.thawVeil.classList.add("is-blooming");

  setTimeout(() => {
    setTheme("sunset");
    populateSunsetDeck(state.capsule);
    goToScreen("screen-6");
    resetFlameField(false);
  }, 300);

  setTimeout(() => {
    els.thawVeil.classList.remove("is-blooming");
  }, 800);
}

/* =====================================================================
   SCREEN 6: SCROLLABLE 4-CARD SUNSET DECK + MULTI-CARD PNG EXPORT
   ===================================================================== */
function getCapsuleCards(capsule) {
  const fromData = normalizeCards(capsule.d || capsule.cards);
  if (fromData) return fromData;
  return craftFallbackCards(capsule.sn, capsule.rn, capsule.k || "general", [], capsule.s || "");
}

function populateSunsetDeck(capsule) {
  const cards = getCapsuleCards(capsule);
  const scenarioKey = capsule.k || "general";

  els.revealFrom.textContent = `FROM ${capsule.sn.toUpperCase()}, WITH CARE`;
  syncCreatorPreviewUI(capsule);
  els.cardDeck.innerHTML = "";

  cards.forEach((card, idx) => {
    const quoteStyle = isQuoteCard(scenarioKey, idx);
    const article = document.createElement("article");
    article.className = `warm-card stagger${idx === 0 ? " warm-card--lead" : ""}${quoteStyle ? " warm-card--quote" : ""}`;
    article.style.setProperty("--i", String(idx + 1));

    const meta = document.createElement("div");
    meta.className = "warm-card__meta";

    const tagEl = document.createElement("span");
    tagEl.className = "warm-card__tag";
    tagEl.textContent = card.tag;

    const stepEl = document.createElement("span");
    stepEl.className = "warm-card__step";
    stepEl.textContent = idx === cards.length - 1 ? "✦" : `0${idx + 1}`;

    meta.appendChild(tagEl);
    meta.appendChild(stepEl);

    const titleEl = document.createElement("h3");
    titleEl.className = "warm-card__title";
    titleEl.textContent = card.title;

    article.appendChild(meta);
    article.appendChild(titleEl);

    if (quoteStyle) {
      const quoteEl = document.createElement("blockquote");
      quoteEl.className = "warm-card__quote-block";
      quoteEl.textContent = card.body;
      article.appendChild(quoteEl);
    } else {
      const bodyEl = document.createElement("p");
      bodyEl.className = "warm-card__body";
      bodyEl.textContent = card.body;
      article.appendChild(bodyEl);
    }

    if (idx === cards.length - 1) {
      const sig = document.createElement("div");
      sig.className = "warm-card__signature";

      const sigLabel = document.createElement("span");
      sigLabel.className = "signature-label";
      sigLabel.textContent = getSignoffLabel(scenarioKey);

      const sigName = document.createElement("span");
      sigName.className = "signature-name";
      sigName.textContent = capsule.sn;

      sig.appendChild(sigLabel);
      sig.appendChild(sigName);
      article.appendChild(sig);
    }

    els.cardDeck.appendChild(article);
  });

  els.affirmationPills.forEach((pill) => pill.classList.remove("is-warmed"));
  els.deckScrollRegion.scrollTop = 0;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapCanvasLines(ctx, text, maxWidth) {
  const words = String(text || "").trim().split(/\s+/);
  const lines = [];
  let current = "";
  words.forEach((word) => {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  });
  if (current) lines.push(current);
  return lines;
}

function downloadSunsetKeepsake() {
  if (!state.capsule) return;
  const { sn, rn, k } = state.capsule;
  const cards = getCapsuleCards(state.capsule);
  const scenarioKey = k || "general";

  const canvas = document.createElement("canvas");
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#FFF8F1");
  bg.addColorStop(0.55, "#FFEDD5");
  bg.addColorStop(1, "#FED7AA");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glowA = ctx.createRadialGradient(220, 200, 30, 220, 200, 480);
  glowA.addColorStop(0, "rgba(251, 146, 60, 0.22)");
  glowA.addColorStop(1, "rgba(251, 146, 60, 0)");
  ctx.fillStyle = glowA;
  ctx.fillRect(0, 0, W, H);

  const glowB = ctx.createRadialGradient(860, 1120, 40, 860, 1120, 460);
  glowB.addColorStop(0, "rgba(249, 115, 22, 0.18)");
  glowB.addColorStop(1, "rgba(249, 115, 22, 0)");
  ctx.fillStyle = glowB;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.fillStyle = "#C2410C";
  ctx.font = "600 18px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`FROM ${sn.toUpperCase()} TO ${rn.toUpperCase()}  ·  WITH CARE`, W / 2, 74);

  ctx.fillStyle = "#292524";
  ctx.font = "500 38px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("A little warmth, just for you.", W / 2, 124);

  const cardX = 72;
  const cardW = W - 144;
  const textMaxW = cardW - 88;
  const areaTop = 160;
  const areaBottom = 1268;
  const maxStackH = areaBottom - areaTop;

  const scales = [
    { bodySize: 22, lineH: 31, titleSize: 24, tagSize: 15, padY: 24, gap: 18, sigH: 52 },
    { bodySize: 20, lineH: 28, titleSize: 22, tagSize: 14, padY: 20, gap: 16, sigH: 48 },
    { bodySize: 18, lineH: 25, titleSize: 20, tagSize: 13.5, padY: 17, gap: 14, sigH: 44 }
  ];

  let chosen = scales[scales.length - 1];
  let measured = [];

  for (const cfg of scales) {
    let totalH = 0;
    const list = cards.map((card, idx) => {
      const quoteStyle = isQuoteCard(scenarioKey, idx);
      ctx.font = quoteStyle
        ? `italic 400 ${cfg.bodySize}px Georgia, serif`
        : `400 ${cfg.bodySize}px -apple-system, BlinkMacSystemFont, sans-serif`;

      const lines = wrapCanvasLines(ctx, card.body, quoteStyle ? textMaxW - 22 : textMaxW).slice(0, 5);
      const isLast = idx === cards.length - 1;
      const h =
        cfg.padY * 2 +
        cfg.tagSize +
        10 +
        cfg.titleSize +
        14 +
        lines.length * cfg.lineH +
        (isLast ? cfg.sigH : 0);

      totalH += h + (idx > 0 ? cfg.gap : 0);
      return { card, idx, quoteStyle, lines, h, isLast };
    });

    chosen = cfg;
    measured = list;
    if (totalH <= maxStackH) break;
  }

  const stackH = measured.reduce((sum, item, i) => sum + item.h + (i > 0 ? chosen.gap : 0), 0);
  let curY = areaTop + Math.max(0, (maxStackH - stackH) / 2);

  measured.forEach(({ card, idx, quoteStyle, lines, h, isLast }) => {
    ctx.save();
    ctx.shadowColor = "rgba(180, 83, 9, 0.09)";
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 12;
    drawRoundedRect(ctx, cardX, curY, cardW, h, 26);
    ctx.fillStyle = quoteStyle ? "rgba(255, 250, 243, 0.95)" : "rgba(255, 254, 252, 0.93)";
    ctx.fill();
    ctx.restore();

    ctx.lineWidth = 1.8;
    ctx.strokeStyle = "rgba(255, 240, 222, 0.98)";
    drawRoundedRect(ctx, cardX, curY, cardW, h, 26);
    ctx.stroke();

    if (idx === 0) {
      const bar = ctx.createLinearGradient(cardX, curY, cardX + cardW, curY);
      bar.addColorStop(0, "rgba(253, 186, 116, 0.2)");
      bar.addColorStop(0.5, "#F97316");
      bar.addColorStop(1, "rgba(253, 186, 116, 0.2)");
      ctx.fillStyle = bar;
      ctx.fillRect(cardX + 26, curY, cardW - 52, 4);
    }

    const innerX = cardX + 44;
    let ty = curY + chosen.padY + chosen.tagSize;

    ctx.textAlign = "left";
    ctx.fillStyle = "#C2410C";
    ctx.font = `600 ${chosen.tagSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.fillText(card.tag.toUpperCase(), innerX, ty);

    ctx.textAlign = "right";
    ctx.fillStyle = "#D97706";
    ctx.fillText(isLast ? "✦" : `0${idx + 1}`, cardX + cardW - 44, ty);

    ty += 10 + chosen.titleSize;
    ctx.textAlign = "left";
    ctx.fillStyle = "#292524";
    ctx.font = `600 ${chosen.titleSize}px -apple-system, BlinkMacSystemFont, sans-serif`;
    ctx.fillText(card.title, innerX, ty);

    const bodyStartY = ty + 14 + chosen.bodySize;
    if (quoteStyle) {
      ctx.fillStyle = "rgba(249, 115, 22, 0.48)";
      ctx.fillRect(innerX, ty + 16, 4, lines.length * chosen.lineH - 4);
      ctx.fillStyle = "#44403C";
      ctx.font = `italic 400 ${chosen.bodySize}px Georgia, serif`;
      lines.forEach((line, li) => {
        ctx.fillText(line, innerX + 20, bodyStartY + li * chosen.lineH);
      });
    } else {
      ctx.fillStyle = "#292524";
      ctx.font = `400 ${chosen.bodySize}px -apple-system, BlinkMacSystemFont, sans-serif`;
      lines.forEach((line, li) => {
        ctx.fillText(line, innerX, bodyStartY + li * chosen.lineH);
      });
    }

    if (isLast) {
      const sigY = curY + h - chosen.padY - 4;
      ctx.fillStyle = "#78716C";
      ctx.font = `400 16px -apple-system, BlinkMacSystemFont, sans-serif`;
      ctx.fillText(getSignoffLabel(scenarioKey), innerX, sigY - 22);

      ctx.fillStyle = "#9A3412";
      ctx.font = `italic 500 26px Georgia, serif`;
      ctx.fillText(sn, innerX, sigY + 6);
    }

    curY += h + chosen.gap;
  });

  ctx.textAlign = "center";
  ctx.fillStyle = "#78716C";
  ctx.font = "500 22px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("✦ thaw.", W / 2, H - 36);

  const safeName = (rn || "keepsake").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const link = document.createElement("a");
  link.download = `thaw-${safeName}-keepsake.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("Keepsake saved");
}

/* ---------- Hash Routing (#thaw=... Opens Directly in Screen 5) ---------- */
function checkUrlHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#thaw=")) {
    const encoded = hash.slice(6);
    try {
      const capsule = decodeCapsule(encoded);
      if (capsule && capsule.sn && capsule.rn && (capsule.d || capsule.cards || capsule.m)) {
        clearFormInputs();
        openSanctuary(capsule, encoded);
        return;
      }
    } catch (_) {
      showToast("Link looks incomplete—starting fresh.");
    }
  }
  resetSenderFlow();
  setTheme("winter");
  resetFlameField(false);
  goToScreen("screen-1");
}

function returnToStart() {
  if (window.location.hash.startsWith("#thaw=")) {
    history.replaceState(null, "", window.location.href.split("#")[0]);
  }
  resetSenderFlow();
  setTheme("winter");
  resetFlameField(false);
  goToScreen("screen-1");
}

/* ---------- Event Wiring ---------- */
els.brandBtn.addEventListener("click", returnToStart);
els.sendOwnBtn.addEventListener("click", returnToStart);

els.situationInput.addEventListener("input", syncPlaceholderVisibility);
els.situationInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    els.s1ContinueBtn.click();
  }
});

els.s1ContinueBtn.addEventListener("click", () => {
  const val = els.situationInput.value.trim();
  if (!val) {
    showToast("Share a few words to begin.");
    els.situationInput.focus();
    return;
  }

  state.situation = val;
  state.scenarioKey = detectScenario(val);
  state.questions = SCENARIOS[state.scenarioKey].questions;
  state.tips = SCENARIOS[state.scenarioKey].tips;
  state.qIndex = 0;
  state.answers = [];

  // Pre-fetch gentle AI questions in the background while user enters names
  state.questionsPromise = callWorker({ action: "questions", situation: val }, 4800);

  goToScreen("screen-2");
});

els.s2BackBtn.addEventListener("click", () => goToScreen("screen-1"));

els.s2ContinueBtn.addEventListener("click", async () => {
  const sn = els.senderNameInput.value.trim();
  const rn = els.recipientNameInput.value.trim();
  if (!sn || !rn) {
    showToast("Please enter both first names.");
    (!sn ? els.senderNameInput : els.recipientNameInput).focus();
    return;
  }

  state.senderName = sn;
  state.recipientName = rn;

  // Apply AI-generated gentle questions if ready (otherwise use instant local fallback)
  if (state.questionsPromise) {
    els.s2ContinueBtn.disabled = true;
    const aiData = await state.questionsPromise;
    state.questionsPromise = null;
    els.s2ContinueBtn.disabled = false;

    if (aiData && Array.isArray(aiData.questions) && aiData.questions.length >= 3) {
      state.questions = aiData.questions.slice(0, 5);
    }
    if (aiData && Array.isArray(aiData.tips) && aiData.tips.length >= 2) {
      state.tips = aiData.tips.slice(0, 3);
    }
  }

  state.qIndex = 0;
  renderQuestion("none");
  goToScreen("screen-3");
});

els.s3BackBtn.addEventListener("click", () => {
  if (state.qIndex > 0) {
    state.qIndex--;
    renderQuestion("backward");
  } else {
    goToScreen("screen-2");
  }
});

els.qaSkipBtn.addEventListener("click", () => handleQaNext(true));
els.qaNextBtn.addEventListener("click", () => handleQaNext(false));

els.s4BackBtn.addEventListener("click", () => {
  goToScreen("screen-3");
  renderQuestion("none");
});

els.adviceDots.forEach((dot) => {
  dot.addEventListener("click", () => {
    const idx = Number(dot.dataset.idx);
    renderAdviceTip(idx);
    clearInterval(state.tipTimer);
    state.tipTimer = setInterval(() => {
      renderAdviceTip((state.tipIndex + 1) % state.tips.length);
    }, 4400);
  });
});

els.s4ShareBtn.addEventListener("click", shareCurrentCapsule);
els.copyLinkPill.addEventListener("click", copyCurrentLinkOnly);

els.previewSpaceBtn.addEventListener("click", () => {
  const encoded = state.currentEncoded || encodeCapsule(state.capsule);
  markCapsuleAsCreated(encoded);
  history.replaceState(null, "", `#thaw=${encoded}`);
  openSanctuary(state.capsule, encoded);
});

els.s5ShareBtn.addEventListener("click", shareCurrentCapsule);
els.s6ShareBtn.addEventListener("click", shareCurrentCapsule);
els.s6BottomShareBtn.addEventListener("click", shareCurrentCapsule);
els.s6CopyBtn.addEventListener("click", copyCurrentLinkOnly);

els.holdRingBtn.addEventListener("contextmenu", (e) => e.preventDefault());
els.holdRingBtn.addEventListener("pointerdown", (e) => {
  if (els.holdRingBtn.setPointerCapture) {
    try { els.holdRingBtn.setPointerCapture(e.pointerId); } catch (_) {}
  }
  startHold(e);
});
els.holdRingBtn.addEventListener("pointerup", () => cancelHold(false));
els.holdRingBtn.addEventListener("pointerleave", () => cancelHold(false));
els.holdRingBtn.addEventListener("pointercancel", () => cancelHold(false));
els.holdRingBtn.addEventListener("lostpointercapture", () => cancelHold(false));

els.affirmationPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    pill.classList.toggle("is-warmed");
    if (pill.classList.contains("is-warmed")) {
      showToast(pill.dataset.react || "Warmth received");
    }
  });
});

els.saveKeepsakeBtn.addEventListener("click", downloadSunsetKeepsake);

window.addEventListener("hashchange", checkUrlHash);

// Guard against browser bfcache / soft-refresh restoring old input text
window.addEventListener("pageshow", () => {
  if (!window.location.hash.startsWith("#thaw=")) {
    resetSenderFlow();
    setTheme("winter");
    resetFlameField(false);
    goToScreen("screen-1");
  }
});

window.addEventListener("resize", () => {
  fitScreenContent($(state.screenId));
  if (state.screenId === "screen-5") positionFlameBehindButton();
});

// Boot cleanly with empty fields (including a post-load clear for Chrome autofill restoration)
startTypewriter();
checkUrlHash();
setTimeout(() => {
  if (state.screenId === "screen-1" && !state.situation) {
    clearFormInputs();
  }
}, 60);
