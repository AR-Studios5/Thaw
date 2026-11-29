/* =====================================================================
   THAW — Phase 2 Live AI Build (Cloudflare Worker + Automatic Fallbacks)
   - Ultra-simple 1-tap MCQ questions + 1 optional 2-word detail
   - Background pre-fetching for instant transitions
   - Organic 3-Blob Hearth Flame + Singing-Bowl Web Audio
   - Zero-DB #thaw= Base64 URL Hash + Sunset Keepsake PNG Export
   ===================================================================== */

const WORKER_URL = "https://thaw-api.wagervisualsff.workers.dev/"; // <-- Paste your https://...workers.dev URL here
const HOLD_MS = 6000;
const RING_CIRC = 2 * Math.PI * 76; // ~477.52

/* ---------- Calm Rotating Placeholders (Screen 1) ---------- */
const PLACEHOLDERS = [
  "Comfort a friend...",
  "Ask your crush out...",
  "Say a warm sorry...",
  "Thank someone who helped..."
];

/* ---------- Ultra-Simple Local Fallback Scenarios (4 Quick Taps + 1 Tiny Optional Detail) ---------- */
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
        q: "What helps them most?",
        options: ["Quiet company", "A gentle check-in", "Space to breathe", "A warm distraction"]
      },
      {
        type: "mcq",
        q: "Pick the vibe of your note.",
        options: ["Soft & gentle", "Short & honest", "Warm & comforting"]
      },
      {
        type: "mcq",
        q: "Can you offer a small help?",
        options: ["Drop off food / chai", "Sit quietly together", "Just send love today"]
      },
      {
        type: "text",
        optional: true,
        q: "Name of who they lost? (optional)",
        placeholder: "e.g. Bruno, or leave blank"
      }
    ],
    tips: [
      {
        title: "Start with presence, not perfection.",
        body: "Sit beside them rather than across from them. A gentle \"I'm here\" carries more warmth than polished words."
      },
      {
        title: "Leave room for quiet.",
        body: "You don't need to fill every silence or fix what hurts. Steady company helps their mind settle."
      },
      {
        title: "Offer one small, specific help.",
        body: "Instead of \"let me know if you need anything,\" try \"I can drop off chai at 6.\""
      }
    ],
    starterChips: [
      "Help me write a reply",
      "Tell them I need space",
      "Let me vent for a moment"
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
        options: ["Broke a promise", "Said something hurtful", "Forgot / wasn't there", "Went quiet too long"]
      },
      {
        type: "mcq",
        q: "How should this feel?",
        options: ["Warm & gentle", "Direct, no excuses", "Calm & unhurried"]
      },
      {
        type: "mcq",
        q: "What next step feels right?",
        options: ["Give them space first", "Talk when they're ready", "Make it up to them"]
      },
      {
        type: "text",
        optional: true,
        q: "One word for what you'll do better? (optional)",
        placeholder: "e.g. Listen, show up, or leave blank"
      }
    ],
    tips: [
      {
        title: "Own the impact, skip the \"but.\"",
        body: "Name what happened clearly without defending your intent in the same breath. Simplicity builds trust faster."
      },
      {
        title: "Leave room for quiet.",
        body: "They may need an hour or a day to exhale. Patience shows your apology is real."
      },
      {
        title: "Let consistency finish the sentence.",
        body: "Keep your next small commitment calmly and quietly. Trust repairs through steady follow-through."
      }
    ],
    starterChips: [
      "Help me set a boundary",
      "How do I respond calmly?",
      "Let me vent for a moment"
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
        q: "Pick your vibe.",
        options: ["Warm & sincere", "Short & brave", "Light & playful"]
      },
      {
        type: "mcq",
        q: "Ideal first hangout?",
        options: ["Coffee & a walk", "Cozy dinner", "Dessert or sunset", "Keep it open"]
      },
      {
        type: "mcq",
        q: "How should it end?",
        options: ["Zero pressure either way", "Ask for this weekend", "Keep it sweet & simple"]
      },
      {
        type: "text",
        optional: true,
        q: "One thing you like about them? (optional)",
        placeholder: "e.g. Their laugh, or leave blank"
      }
    ],
    tips: [
      {
        title: "Be warm, not rehearsed.",
        body: "A slightly nervous, real smile feels far safer than a perfect script."
      },
      {
        title: "Keep the invitation easy.",
        body: "Suggesting a simple plan removes guesswork while leaving them room to answer comfortably."
      },
      {
        title: "Breathe through the pause.",
        body: "Surprise often looks like a few quiet seconds. Take one slow breath and let your words land."
      }
    ],
    starterChips: [
      "Help me write a reply",
      "How do I respond calmly?",
      "Help me let them down gently"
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
        options: ["Listened when I needed it", "Helped me solve something", "Showed up unexpectedly", "Always supports me"]
      },
      {
        type: "mcq",
        q: "Pick the tone.",
        options: ["Warm & heartfelt", "Short & genuine", "Light & uplifting"]
      },
      {
        type: "mcq",
        q: "Want to add a gesture?",
        options: ["Coffee / treat on me", "Catch up soon", "Just a warm thank-you"]
      },
      {
        type: "text",
        optional: true,
        q: "One word that describes them? (optional)",
        placeholder: "e.g. Steady, kind, or leave blank"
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
    ],
    starterChips: [
      "Help me write a reply",
      "How do I respond calmly?",
      "Suggest a warm follow-up"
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
        q: "What's your main goal?",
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
        q: "One tiny detail to include? (optional)",
        placeholder: "e.g. A shared joke, or leave blank"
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
    ],
    starterChips: [
      "Help me write a reply",
      "How do I respond calmly?",
      "Let me vent for a moment"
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
  linkReadyTimer: null,
  questionsPromise: null,
  capsule: null,
  shareUrl: "",

  isHolding: false,
  holdStart: 0,
  rafId: null,
  lastCuePhase: -1,
  thawed: false,

  chatInitialized: false,
  chatHistory: []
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
  qaAnswerArea: $("qaAnswerArea"),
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
  copyLinkPill: $("copyLinkPill"),
  previewSpaceBtn: $("previewSpaceBtn"),

  sanctuaryTitle: $("sanctuaryTitle"),
  holdZone: $("holdZone"),
  holdRingBtn: $("holdRingBtn"),
  ringProgress: $("ringProgress"),
  holdLabel: $("holdLabel"),
  sanctuaryCue: $("sanctuaryCue"),

  revealScrollRegion: $("revealScrollRegion"),
  revealFrom: $("revealFrom"),
  revealBody: $("revealBody"),
  revealSignoffName: $("revealSignoffName"),
  affirmationPills: document.querySelectorAll("#screen-6a .affirmation-pill"),
  saveKeepsakeBtn: $("saveKeepsakeBtn"),
  revealChatForm: $("revealChatForm"),
  revealChatInput: $("revealChatInput"),

  backToMessageBtn: $("backToMessageBtn"),
  crisisBanner: $("crisisBanner"),
  closeCrisisBtn: $("closeCrisisBtn"),
  chatThread: $("chatThread"),
  chatChips: $("chatChips"),
  chatPageForm: $("chatPageForm"),
  chatPageInput: $("chatPageInput")
};

/* =====================================================================
   CLOUDFLARE WORKER API BRIDGE (With Timeout + Silent Local Fallback)
   ===================================================================== */
function isWorkerConfigured() {
  return WORKER_URL && WORKER_URL.startsWith("http") && !WORKER_URL.includes("PASTE_YOUR");
}

async function callWorker(payload, timeoutMs = 6500) {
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
    filter.frequency.setValueAtTime(240, now);
    filter.frequency.exponentialRampToValueAtTime(640, now + 6.0);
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
    const triad = [392.0, 493.88, 587.33];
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

/* ---------- Utilities, Auto-Fit & Always-Top Scroll Reset ---------- */
let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("is-visible"), 2200);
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

function setTheme(name) {
  document.documentElement.dataset.theme = name;
}

function resetScrollPosition(screenEl) {
  window.scrollTo(0, 0);
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  if (screenEl) {
    screenEl.scrollTop = 0;
    const revealScroll = screenEl.querySelector(".reveal-scroll-region");
    if (revealScroll) revealScroll.scrollTop = 0;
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

/* ---------- Scenario Detection & Local Fallback Letter ---------- */
function detectScenario(text) {
  const t = text.toLowerCase();
  if (/(pet|dog|cat|passed away|died|loss|grief|funeral|lost my|lost their)/.test(t)) return "loss";
  if (/(apolog|sorry|broke|promise|messed up|forgive|hurt them|let .* down)/.test(t)) return "apology";
  if (/(crush|ask .* out|ask out|date|feelings for|confess|like them)/.test(t)) return "crush";
  if (/(thank|grateful|helped|appreciate|mentor|saved me)/.test(t)) return "gratitude";
  return "general";
}

function craftFallbackMessage(sender, recipient, scenarioKey, answers) {
  const tinyDetail = answers
    .filter((a) => a && a.type === "text" && a.value.trim())
    .map((a) => a.value.trim().replace(/\.$/, ""))[0] || "";

  if (scenarioKey === "loss") {
    return [
      `${recipient}, I'm holding you gently in my thoughts today. You don't need to be strong or reply right now.`,
      tinyDetail
        ? `${tinyDetail} was so deeply loved and lucky to have you. Whenever you want quiet company or silence, I'm here.`
        : `They were so deeply loved and lucky to have you. Whenever you want quiet company or silence, I'm here.`
    ].join("\n\n");
  }

  if (scenarioKey === "apology") {
    return [
      `${recipient}, I owe you an honest apology with no excuses. I hurt your trust, and you deserved better from me.`,
      `${tinyDetail ? `Moving forward, I'm focused on ${tinyDetail.toLowerCase()}. ` : ""}Take all the time and space you need—I care about you too much to rush this.`
    ].join("\n\n");
  }

  if (scenarioKey === "crush") {
    return [
      `${recipient}, I wanted to be a little brave and say this simply—time with you has quietly become my favorite part of the week.`,
      `${tinyDetail ? `I really love ${tinyDetail.toLowerCase()}. ` : ""}Would you let me take you out sometime soon? Zero pressure either way.`
    ].join("\n\n");
  }

  if (scenarioKey === "gratitude") {
    return [
      `${recipient}, I wanted to pause and thank you properly. You showed up when it truly mattered, and it stayed with me.`,
      `${tinyDetail ? `You are genuinely ${tinyDetail.toLowerCase()}, and ` : ""}I'm so grateful to have you in my corner.`
    ].join("\n\n");
  }

  return [
    `${recipient}, I've been holding this quietly and wanted to share it gently. You matter a lot to me.`,
    `${tinyDetail ? `Thinking of ${tinyDetail.toLowerCase()} made me smile. ` : ""}There's no rush to reply—whenever you feel ready to talk, I'm here.`
  ].join("\n\n");
}

/* ---------- Screen 3: 1-at-a-Time Simple Sliding Questions ---------- */
function renderQuestion(direction = "none") {
  const qObj = state.questions[state.qIndex];
  const saved = state.answers[state.qIndex]?.value || "";

  const applyContent = () => {
    els.qaCounter.textContent = `${state.qIndex + 1} of ${state.questions.length}`;
    els.qaQuestionTitle.textContent = qObj.q;
    els.qaNextBtn.innerHTML =
      state.qIndex === state.questions.length - 1
        ? `Finish <span aria-hidden="true">→</span>`
        : `Next <span aria-hidden="true">→</span>`;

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
      input.maxLength = 60;
      input.placeholder = qObj.placeholder || "2–4 words, or leave blank...";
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

function handleQaNext() {
  const qObj = state.questions[state.qIndex];
  const current = state.answers[state.qIndex]?.value?.trim() || "";

  if (qObj.type === "mcq" && !current) {
    showToast("Tap the option that fits best.");
    return;
  }

  if (state.qIndex < state.questions.length - 1) {
    state.qIndex++;
    renderQuestion("forward");
  } else {
    openScreen4();
  }
}

/* ---------- Screen 4: Grounding Carousel + Live Gemini Letter Generation ---------- */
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
  clearTimeout(state.linkReadyTimer);
}

async function openScreen4() {
  const rn = state.recipientName;
  const sn = state.senderName;
  const compactAnswers = state.answers
    .filter((a) => a && a.value && a.value.trim())
    .map((a) => `${a.q}: ${a.value.trim()}`);

  els.readyTitle.textContent = `A little warmth, ready for ${rn}.`;
  els.craftingText.textContent = `Crafting ${rn}'s space...`;
  els.craftingPill.classList.remove("is-hidden");
  els.readyActions.classList.add("is-hidden");

  goToScreen("screen-4");
  startAdviceLoop();

  // Wait at least 2.4s so the user sees the calming tips, while Gemini crafts the note
  const minDelay = new Promise((r) => setTimeout(r, 2400));
  const aiResult = await callWorker({
    action: "letter",
    senderName: sn,
    recipientName: rn,
    situation: state.situation,
    answers: compactAnswers
  });
  await minDelay;

  const finalMessage =
    aiResult && typeof aiResult.message === "string" && aiResult.message.trim()
      ? aiResult.message.trim()
      : craftFallbackMessage(sn, rn, state.scenarioKey, state.answers);

  const starterChips =
    aiResult && Array.isArray(aiResult.starterChips) && aiResult.starterChips.length >= 2
      ? aiResult.starterChips.slice(0, 3)
      : (SCENARIOS[state.scenarioKey] || SCENARIOS.general).starterChips;

  state.capsule = {
    sn,
    rn,
    k: state.scenarioKey,
    s: state.situation,
    m: finalMessage,
    c: starterChips
  };

  const encoded = encodeCapsule(state.capsule);
  const baseUrl = window.location.href.split("#")[0];
  state.shareUrl = `${baseUrl}#thaw=${encoded}`;

  if (state.screenId === "screen-4") {
    els.craftingPill.classList.add("is-hidden");
    els.readyActions.classList.remove("is-hidden");
    fitScreenContent($("screen-4"));
  }
}

/* =====================================================================
   SCREEN 5: ORGANIC HEARTH FLAME (40% -> 100% SOFT GOLDEN BLOOM)
   ===================================================================== */
function positionFlameBehindButton() {
  const rect = els.holdRingBtn.getBoundingClientRect();
  if (rect.width > 0) {
    els.flameField.style.setProperty("--flame-x", `${rect.left + rect.width / 2}px`);
    els.flameField.style.setProperty("--flame-y", `${rect.top + rect.height / 2}px`);
  }
}

function resetFlameField(animated = false) {
  els.flameField.classList.remove("is-blooming");
  els.flameField.classList.toggle("is-resetting", animated);
  els.flameField.style.transform = "translate3d(-50%, -50%, 0) scale(0.2)";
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

function openSanctuary(capsule) {
  state.capsule = capsule;
  state.thawed = false;
  state.chatInitialized = false;
  state.chatHistory = [];
  state.lastCuePhase = -1;

  setTheme("winter");
  resetFlameField(false);
  els.thawVeil.classList.remove("is-blooming");

  els.sanctuaryTitle.textContent = `${capsule.sn} took a quiet moment to make this for you, ${capsule.rn}.`;
  setRingProgress(0);
  els.holdLabel.innerHTML = "Press &amp; hold<br/>for 6s";
  els.sanctuaryCue.textContent = "Hold steady to let the warmth in.";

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
  const progress = Math.min(1, elapsed / HOLD_MS);
  const remaining = Math.max(0, (HOLD_MS - elapsed) / 1000);

  setRingProgress(progress);
  els.holdLabel.innerHTML = `${remaining.toFixed(1)}s<span class="hold-sub-cue">breathing</span>`;

  const flameScale = 0.2 + progress * 0.8;
  const flameRiseY = -50 - progress * 4;
  const flameOpacity = Math.min(0.85, progress * 0.85);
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

  if (progress >= 1) {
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

  els.flameField.classList.add("is-blooming");
  Soundscape.playMajorTriadResolve();

  els.thawVeil.classList.remove("is-blooming");
  void els.thawVeil.offsetWidth;
  els.thawVeil.classList.add("is-blooming");

  setTimeout(() => {
    setTheme("sunset");
    populateSunsetReveal(state.capsule);
    goToScreen("screen-6a");
    resetFlameField(false);
  }, 300);

  setTimeout(() => {
    els.thawVeil.classList.remove("is-blooming");
  }, 800);
}

/* =====================================================================
   SCREEN 6A: SUNSET KEEPSAKE + CANVAS PNG DOWNLOAD
   ===================================================================== */
function populateSunsetReveal(capsule) {
  els.revealFrom.textContent = `FROM ${capsule.sn.toUpperCase()}, WITH CARE`;
  els.revealSignoffName.textContent = capsule.sn;
  els.revealChatInput.value = "";

  els.revealBody.innerHTML = "";
  const paragraphs = (capsule.m || "").split(/\n\n+/).filter(Boolean);
  paragraphs.forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    els.revealBody.appendChild(p);
  });

  els.affirmationPills.forEach((pill) => pill.classList.remove("is-warmed"));
  els.revealScrollRegion.scrollTop = 0;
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

function wrapCanvasText(ctx, text, maxWidth) {
  const paragraphs = text.split(/\n\n+/);
  const lines = [];
  paragraphs.forEach((para, pIdx) => {
    const words = para.split(/\s+/);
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
    if (pIdx < paragraphs.length - 1) lines.push("");
  });
  return lines;
}

function downloadSunsetKeepsake() {
  if (!state.capsule) return;
  const { sn, rn, m } = state.capsule;

  const canvas = document.createElement("canvas");
  const W = 1080;
  const H = 1350;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#FFF9F3");
  bg.addColorStop(0.55, "#FFEDD5");
  bg.addColorStop(1, "#FED7AA");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(240, 240, 40, 240, 240, 500);
  glow.addColorStop(0, "rgba(251, 146, 60, 0.24)");
  glow.addColorStop(1, "rgba(251, 146, 60, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#292524";
  ctx.font = "500 44px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("A little warmth, just for you.", W / 2, 196);

  const cardX = 88, cardY = 256, cardW = W - 176, cardH = 920;

  ctx.save();
  ctx.shadowColor = "rgba(180, 83, 9, 0.12)";
  ctx.shadowBlur = 44;
  ctx.shadowOffsetY = 18;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.fillStyle = "rgba(255, 254, 252, 0.94)";
  ctx.fill();
  ctx.restore();

  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 241, 226, 0.98)";
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.stroke();

  const barGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  barGrad.addColorStop(0, "rgba(253, 186, 116, 0.2)");
  barGrad.addColorStop(0.5, "#F97316");
  barGrad.addColorStop(1, "rgba(253, 186, 116, 0.2)");
  ctx.fillStyle = barGrad;
  ctx.fillRect(cardX + 38, cardY, cardW - 76, 5);

  ctx.textAlign = "left";
  ctx.fillStyle = "#C2410C";
  ctx.font = "600 22px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`FROM ${sn.toUpperCase()}, WITH CARE`, cardX + 68, cardY + 84);

  ctx.fillStyle = "#292524";
  ctx.font = "400 33px -apple-system, BlinkMacSystemFont, sans-serif";
  const lines = wrapCanvasText(ctx, m, cardW - 136);
  let y = cardY + 162;
  lines.slice(0, 12).forEach((line) => {
    if (line === "") y += 28;
    else { ctx.fillText(line, cardX + 68, y); y += 54; }
  });

  const sigY = cardY + cardH - 124;
  ctx.fillStyle = "#78716C";
  ctx.font = "400 25px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Always in your corner,", cardX + 68, sigY);

  ctx.fillStyle = "#9A3412";
  ctx.font = "italic 500 44px Georgia, serif";
  ctx.fillText(sn, cardX + 68, sigY + 54);

  ctx.textAlign = "center";
  ctx.fillStyle = "#78716C";
  ctx.font = "500 24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("✦ thaw.", W / 2, H - 72);

  const safeName = (rn || "keepsake").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const link = document.createElement("a");
  link.download = `thaw-${safeName}-keepsake.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("Keepsake saved");
}

/* =====================================================================
   SCREEN 6B: LIVE GEMINI AI COMPANION + AUTOMATIC LOCAL FALLBACK
   ===================================================================== */
function checkCrisis(text) {
  const re = /\b(suicide|kill myself|end my life|want to die|self[- ]?harm|hurt myself|no reason to live|can't go on)\b/i;
  if (re.test(text)) {
    els.crisisBanner.classList.remove("is-hidden");
  }
}

function appendBubble(text, role) {
  const row = document.createElement("div");
  row.className = `bubble-row bubble-row--${role}`;

  const bubble = document.createElement("div");
  bubble.className = `bubble bubble--${role}`;
  bubble.textContent = text;

  row.appendChild(bubble);
  els.chatThread.appendChild(row);
  els.chatThread.scrollTop = els.chatThread.scrollHeight;
  return row;
}

function appendTypingIndicator() {
  const row = document.createElement("div");
  row.className = "bubble-row bubble-row--ai";

  const bubble = document.createElement("div");
  bubble.className = "bubble bubble--ai";
  bubble.innerHTML = `
    <div class="typing-dots" aria-label="Companion is typing">
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
      <span class="typing-dot"></span>
    </div>
  `;

  row.appendChild(bubble);
  els.chatThread.appendChild(row);
  els.chatThread.scrollTop = els.chatThread.scrollHeight;
  return row;
}

function renderStarterChips(capsule) {
  const chips =
    Array.isArray(capsule.c) && capsule.c.length
      ? capsule.c
      : (SCENARIOS[capsule.k] || SCENARIOS.general).starterChips;

  els.chatChips.innerHTML = "";
  chips.forEach((label) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "chat-chip";
    btn.textContent = label;
    btn.addEventListener("click", () => handleSendChat(label, false));
    els.chatChips.appendChild(btn);
  });
}

function buildCompanionWelcome(capsule) {
  const { sn, rn, k } = capsule;
  if (k === "loss") {
    return `Hi ${rn}. I'm so sorry for what you're carrying. Everything here stays private—no pressure to reply to ${sn} until you're ready.`;
  }
  if (k === "apology") {
    return `Hi ${rn}. Receiving an apology from ${sn} can bring mixed feelings. Everything here stays private—I can help you sort your thoughts or set a boundary.`;
  }
  if (k === "crush") {
    return `Hi ${rn}. That took real warmth from ${sn}. Take a slow breath—everything here stays private, whether you want to craft a yes or a gentle no.`;
  }
  return `Hi ${rn}. Everything we share here stays completely private on your screen. I already have the context from ${sn}'s note whenever you're ready.`;
}

function buildFallbackReply(userMsg, capsule) {
  const t = userMsg.toLowerCase();
  const { sn, rn, k } = capsule;

  if (/(down gently|let them down|gentle no|not interested|friends)/.test(t)) {
    return `Here is a warm, kind reply for ${sn}:\n\n"Thank you for being so open and thoughtful. I genuinely appreciate you, though I see us best as friends."`;
  }
  if (/(space|time|boundary|not ready|pause|later)/.test(t)) {
    return `It's completely okay to go slowly, ${rn}. You could send ${sn}:\n\n"Thank you for sharing this with me. I need a little quiet time to sit with it, and I'll reach back out soon."`;
  }
  if (/(reply|respond|write|draft|follow-up|yes)/.test(t)) {
    if (k === "crush") {
      return `Two natural ways to reply to ${sn}:\n\n• Warm yes: "This genuinely made my week. I'd really love that—when are you free?"\n• Easygoing: "You made me smile so much reading this. Let's grab coffee soon."`;
    }
    if (k === "apology") {
      return `Two calm replies for ${sn}:\n\n• Open: "Thank you for owning this honestly. Let's talk calmly tomorrow."\n• Unhurried: "I appreciate you saying this. I still need a day to process before we talk."`;
    }
    return `Two simple replies for ${sn}:\n\n• Warm: "Reading this really meant a lot to me. Thank you."\n• Short: "Thank you for being so thoughtful—I really appreciate you."`;
  }
  if (/(vent|feel|sad|hurt|cry|confused|nervous|overwhelm)/.test(t)) {
    return `Take your time, ${rn}. You don't need to filter anything here. What part of ${sn}'s note landed heaviest for you?`;
  }
  return `I'm here with you, ${rn}. You don't have to rush into the perfect reply—tell me if you want to vent freely, set a boundary, or see two short reply ideas.`;
}

function ensureChatInitialized() {
  if (state.chatInitialized) return;
  state.chatInitialized = true;
  state.chatHistory = [];
  els.chatThread.innerHTML = "";
  els.crisisBanner.classList.add("is-hidden");
  renderStarterChips(state.capsule);
  const welcome = buildCompanionWelcome(state.capsule);
  appendBubble(welcome, "ai");
  state.chatHistory.push({ role: "assistant", text: welcome });
}

async function handleSendChat(rawText, fromRevealScreen = false) {
  const msg = rawText.trim();
  if (!msg) return;

  ensureChatInitialized();
  if (fromRevealScreen) {
    goToScreen("screen-6b");
  }

  checkCrisis(msg);
  appendBubble(msg, "user");
  state.chatHistory.push({ role: "user", text: msg });
  els.revealChatInput.value = "";
  els.chatPageInput.value = "";

  const typingRow = appendTypingIndicator();

  const aiResult = await callWorker({
    action: "chat",
    senderName: state.capsule.sn,
    recipientName: state.capsule.rn,
    situation: state.capsule.s || "",
    letter: state.capsule.m || "",
    userMessage: msg,
    history: state.chatHistory
  });

  const reply =
    aiResult && typeof aiResult.reply === "string" && aiResult.reply.trim()
      ? aiResult.reply.trim()
      : buildFallbackReply(msg, state.capsule);

  typingRow.remove();
  appendBubble(reply, "ai");
  state.chatHistory.push({ role: "assistant", text: reply });
}

/* ---------- Hash Routing (#thaw=... Opens Directly in Screen 5) ---------- */
function checkUrlHash() {
  const hash = window.location.hash || "";
  if (hash.startsWith("#thaw=")) {
    try {
      const capsule = decodeCapsule(hash.slice(6));
      if (capsule && capsule.m && capsule.sn && capsule.rn) {
        openSanctuary(capsule);
        return;
      }
    } catch (_) {
      showToast("Link looks incomplete—starting fresh.");
    }
  }
  setTheme("winter");
  resetFlameField(false);
  goToScreen("screen-1");
}

/* ---------- Event Wiring ---------- */
els.brandBtn.addEventListener("click", () => {
  if (window.location.hash.startsWith("#thaw=")) {
    history.replaceState(null, "", window.location.href.split("#")[0]);
  }
  setTheme("winter");
  resetFlameField(false);
  goToScreen("screen-1");
});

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

  // Pre-fetch ultra-simple AI questions in the background while user enters names
  state.questionsPromise = callWorker({ action: "questions", situation: val }, 4500);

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

  // Apply AI-generated simple questions if ready (otherwise use instant local fallback)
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

els.qaNextBtn.addEventListener("click", handleQaNext);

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

els.copyLinkPill.addEventListener("click", async () => {
  const ok = await copyToClipboard(state.shareUrl);
  showToast(ok ? "Custom link copied" : "Tap Preview to open their space");
});

els.previewSpaceBtn.addEventListener("click", () => {
  const encoded = encodeCapsule(state.capsule);
  history.replaceState(null, "", `#thaw=${encoded}`);
  openSanctuary(state.capsule);
});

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

els.revealChatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleSendChat(els.revealChatInput.value, true);
});

els.chatPageForm.addEventListener("submit", (e) => {
  e.preventDefault();
  handleSendChat(els.chatPageInput.value, false);
});

els.backToMessageBtn.addEventListener("click", () => goToScreen("screen-6a"));
els.closeCrisisBtn.addEventListener("click", () => els.crisisBanner.classList.add("is-hidden"));

window.addEventListener("hashchange", checkUrlHash);
window.addEventListener("resize", () => {
  fitScreenContent($(state.screenId));
  if (state.screenId === "screen-5") positionFlameBehindButton();
});

// Boot
startTypewriter();
checkUrlHash();
