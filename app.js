/* =====================================================================
   THAW — Phase 1 Flagship Interactive Prototype
   Screens 1-4 Intact | Screens 5, 6A, 6B Upgraded:
   - 40% -> 100% GPU Warmth Aura + 0.6s Bright Flash Reveal
   - Synced Web Audio Warm Harmonic Hum + Resonant Flash Glass Bell
   - Editorial Sunset Keepsake Card + HTML5 Canvas PNG Export
   - Flagship Apple-Grade Warm AI Companion with Starter Chips & Typing Dots
   ===================================================================== */

const WORKER_URL = ""; // Phase 2: Paste deployed Cloudflare Worker URL here
const HOLD_MS = 6000;
const RING_CIRC = 2 * Math.PI * 74; // ~464.96

/* ---------- Rotating Typewriter Placeholders (Screen 1) ---------- */
const PLACEHOLDERS = [
  "Comfort your friend...",
  "Ask your crush out...",
  "Apologize warmly...",
  "Thank someone who helped..."
];

/* ---------- Situation-Aware Question, Advice & Starter Chips Engine ---------- */
const SCENARIOS = {
  loss: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two right now?",
        options: [
          "We're as close as ever",
          "Close, but things feel a little different",
          "We've drifted apart a little",
          "It's complicated right now"
        ]
      },
      {
        type: "mcq",
        q: "How do they usually handle heavy moments?",
        options: [
          "They like quiet company without many words",
          "They open up when asked gently",
          "They distract themselves and stay busy",
          "They pull back until they feel steady"
        ]
      },
      {
        type: "text",
        q: "What is one small memory or detail you love about who they lost?",
        placeholder: "e.g. How happily their dog ran to the door every evening..."
      },
      {
        type: "mcq",
        q: "What tone feels most comforting for them today?",
        options: [
          "Soft, warm, and unhurried",
          "Short, honest, and grounded",
          "Gentle with a tiny ray of warmth"
        ]
      },
      {
        type: "mcq",
        q: "What kind of support can you genuinely offer this week?",
        options: [
          "Sitting quietly with them or bringing food",
          "Just checking in with zero pressure to reply",
          "A slow walk or call whenever they're ready"
        ]
      },
      {
        type: "text",
        q: "If you could leave them with one sentence they'd remember tonight, what is it?",
        placeholder: "e.g. You gave them the softest, happiest life..."
      }
    ],
    tips: [
      {
        title: "Start with presence, not perfection.",
        body: "Sit beside them, rather than across from them. Sometimes \"I'm here\" says more than finding all the right words."
      },
      {
        title: "Leave a little room for silence.",
        body: "You don't need to fill every pause or solve what they're feeling. Let them share at their own pace."
      },
      {
        title: "Offer something small and specific.",
        body: "Instead of \"let me know if you need anything,\" try \"I can drop off chai on your doorstep at 6.\""
      }
    ],
    starterChips: [
      "Help me write a short reply",
      "Tell them I need a little time",
      "I just need to vent"
    ]
  },

  apology: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two right now?",
        options: [
          "We're as close as ever",
          "Close, but things feel tense right now",
          "We've drifted apart a little",
          "It's complicated right now"
        ]
      },
      {
        type: "mcq",
        q: "What part hurts most to own up to?",
        options: [
          "I broke a promise they counted on",
          "I spoke carelessly and hurt them",
          "I wasn't there when they needed me",
          "I avoided the conversation for too long"
        ]
      },
      {
        type: "text",
        q: "What do you want them to know you understand about how it felt for them?",
        placeholder: "e.g. I know it felt like I didn't prioritize your trust..."
      },
      {
        type: "mcq",
        q: "What matters most to you in sending this?",
        options: [
          "Taking full responsibility with no excuses",
          "Giving them space without rushing forgiveness",
          "Rebuilding trust through consistent actions"
        ]
      },
      {
        type: "mcq",
        q: "How should the message end?",
        options: [
          "Letting them set the pace for talking",
          "Inviting a calm conversation when they're ready",
          "Simply leaving warmth at their door"
        ]
      },
      {
        type: "text",
        q: "What is one concrete thing you want to do differently moving forward?",
        placeholder: "e.g. Communicate early instead of going quiet..."
      }
    ],
    tips: [
      {
        title: "Own the impact, skip the \"but.\"",
        body: "A clean apology names what happened without defending your intention in the same breath."
      },
      {
        title: "Leave a little room for silence.",
        body: "They might need a minute—or a day—to let their guard down. Patience proves your apology is real."
      },
      {
        title: "Let action finish the sentence.",
        body: "Keep your next small commitment effortlessly. Trust usually returns through quiet consistency."
      }
    ],
    starterChips: [
      "Help me set a kind boundary",
      "How should I respond?",
      "I still feel hurt & need to vent"
    ]
  },

  crush: {
    questions: [
      {
        type: "mcq",
        q: "Where do things stand between you two right now?",
        options: [
          "Close friends who talk almost daily",
          "Warm energy, lots of shared laughs",
          "We chat occasionally and I want to get closer",
          "New connection, exciting spark"
        ]
      },
      {
        type: "text",
        q: "What is one small thing about them that makes you smile?",
        placeholder: "e.g. How genuinely excited they get talking about music..."
      },
      {
        type: "mcq",
        q: "What vibe feels most like you?",
        options: [
          "Warm, sincere, and unhurried",
          "Direct, brave, and zero-pressure",
          "Lighthearted with a gentle smile"
        ]
      },
      {
        type: "mcq",
        q: "What kind of first hangout sounds best?",
        options: [
          "Coffee or dessert and an easy walk",
          "Dinner somewhere cozy",
          "Something playful—bookstore, arcade, or sunset"
        ]
      },
      {
        type: "mcq",
        q: "If they feel unsure, what do you want them to feel?",
        options: [
          "Completely safe to be honest either way",
          "Appreciated without any awkwardness",
          "Glad that I was brave enough to tell them"
        ]
      },
      {
        type: "text",
        q: "Finish this thought for them: \"Whenever we're together, I notice...\"",
        placeholder: "e.g. Time moves way too fast and everything feels lighter..."
      }
    ],
    tips: [
      {
        title: "Be warm, not rehearsed.",
        body: "A slightly nervous, genuine smile is far more disarming than a polished script."
      },
      {
        title: "Keep the invitation easy to answer.",
        body: "Suggesting a simple time and place removes guesswork while leaving them room to say yes comfortably."
      },
      {
        title: "Respect the pause.",
        body: "Surprise can look like quietness for a few seconds. Breathe, smile, and let it land."
      }
    ],
    starterChips: [
      "Help me write a warm yes",
      "How do I let them down gently?",
      "Help me sort out how I feel"
    ]
  },

  gratitude: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two right now?",
        options: [
          "We're as close as ever",
          "Someone I deeply respect and look up to",
          "We haven't caught up in a while",
          "Quietly important in my daily life"
        ]
      },
      {
        type: "text",
        q: "What exact moment or gesture of theirs stayed with you?",
        placeholder: "e.g. Staying up late to walk me through everything..."
      },
      {
        type: "mcq",
        q: "How did their help shift things for you?",
        options: [
          "It made me feel less alone",
          "It gave me confidence when I doubted myself",
          "It quietly saved my week",
          "It reminded me what kindness looks like"
        ]
      },
      {
        type: "mcq",
        q: "How do they usually react to compliments?",
        options: [
          "They brush it off, so gentle sincerity works best",
          "They light up when details are specific",
          "They treasure quiet notes they can re-read"
        ]
      },
      {
        type: "text",
        q: "One quality about them you wish they saw in themselves?",
        placeholder: "e.g. How calm and steady you make every room feel..."
      }
    ],
    tips: [
      {
        title: "Name the specific moment.",
        body: "People forget generic \"thanks,\" but they carry a specific memory of how they helped for years."
      },
      {
        title: "Don't rush past their reaction.",
        body: "If they say \"it was nothing,\" gently smile and say \"it meant a lot to me.\""
      },
      {
        title: "Offer something small and specific.",
        body: "Pair your words with a tiny gesture—their favorite snack or a coffee next time you meet."
      }
    ],
    starterChips: [
      "Help me write a warm reply",
      "How should I respond?",
      "Suggest a thoughtful follow-up"
    ]
  },

  general: {
    questions: [
      {
        type: "mcq",
        q: "How close are you two right now?",
        options: [
          "We're as close as ever",
          "Close, but things feel a little different",
          "We've drifted apart a little",
          "It's complicated right now"
        ]
      },
      {
        type: "mcq",
        q: "What feels hardest about starting this conversation?",
        options: [
          "Finding words that don't sound clumsy",
          "Not wanting to overwhelm them",
          "Being vulnerable first",
          "Making sure they feel genuinely cared for"
        ]
      },
      {
        type: "text",
        q: "What is one thing you truly appreciate about them?",
        placeholder: "e.g. How deeply they care about the people around them..."
      },
      {
        type: "mcq",
        q: "What warmth do you want them to feel after reading?",
        options: [
          "Seen, safe, and unhurried",
          "Supported with zero pressure to reply",
          "Closer and hopeful about us"
        ]
      },
      {
        type: "mcq",
        q: "What pace feels right after they open this?",
        options: [
          "No need to reply until they feel ready",
          "A quiet talk when we're both free",
          "Just knowing I'm in their corner today"
        ]
      },
      {
        type: "text",
        q: "If you could add one honest personal line at the end, what would it be?",
        placeholder: "e.g. No matter how busy life gets, I'm always rooting for you..."
      }
    ],
    tips: [
      {
        title: "Start with presence, not perfection.",
        body: "Sit beside them, rather than across from them. Sometimes \"I'm here\" says more than finding all the right words."
      },
      {
        title: "Leave a little room for silence.",
        body: "You don't need to fill every pause or solve what they're feeling. Let them share at their own pace."
      },
      {
        title: "Offer something small and specific.",
        body: "A simple concrete gesture—a walk, a warm drink, or a quiet check-in tomorrow—grounds your words in care."
      }
    ],
    starterChips: [
      "Help me write a reply",
      "How should I respond?",
      "I just need to vent"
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
  capsule: null,
  shareUrl: "",

  // Hold ring state
  isHolding: false,
  holdStart: 0,
  rafId: null,
  lastCuePhase: -1,
  thawed: false,

  // Chat state
  chatInitialized: false
};

/* ---------- DOM Elements ---------- */
const $ = (id) => document.getElementById(id);

const els = {
  brandBtn: $("brandBtn"),
  footerDots: document.querySelectorAll("#footerDots .step-dot"),
  toast: $("toast"),
  warmthAura: $("warmthAura"),
  thawFlash: $("thawFlash"),

  // Screen 1
  situationInput: $("situationInput"),
  typewriterOverlay: $("typewriterOverlay"),
  typewriterText: $("typewriterText"),
  s1ContinueBtn: $("s1ContinueBtn"),

  // Screen 2
  s2BackBtn: $("s2BackBtn"),
  senderNameInput: $("senderNameInput"),
  recipientNameInput: $("recipientNameInput"),
  s2ContinueBtn: $("s2ContinueBtn"),

  // Screen 3
  s3BackBtn: $("s3BackBtn"),
  qaSlideBody: $("qaSlideBody"),
  qaCounter: $("qaCounter"),
  qaQuestionTitle: $("qaQuestionTitle"),
  qaAnswerArea: $("qaAnswerArea"),
  qaNextBtn: $("qaNextBtn"),

  // Screen 4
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

  // Screen 5
  sanctuaryBadgeText: $("sanctuaryBadgeText"),
  sanctuaryTitle: $("sanctuaryTitle"),
  holdZone: $("holdZone"),
  holdRingBtn: $("holdRingBtn"),
  ringProgress: $("ringProgress"),
  holdLabel: $("holdLabel"),
  sanctuaryCue: $("sanctuaryCue"),

  // Screen 6A
  revealScrollRegion: $("revealScrollRegion"),
  revealFrom: $("revealFrom"),
  revealBody: $("revealBody"),
  revealSignoffName: $("revealSignoffName"),
  affirmationPills: document.querySelectorAll("#screen-6a .affirmation-pill"),
  saveKeepsakeBtn: $("saveKeepsakeBtn"),
  revealChatForm: $("revealChatForm"),
  revealChatInput: $("revealChatInput"),

  // Screen 6B
  backToMessageBtn: $("backToMessageBtn"),
  crisisBanner: $("crisisBanner"),
  closeCrisisBtn: $("closeCrisisBtn"),
  chatThread: $("chatThread"),
  chatChips: $("chatChips"),
  chatPageForm: $("chatPageForm"),
  chatPageInput: $("chatPageInput")
};

/* ---------- Web Audio Engine: Rising Warm Hum + Bright Flash Glass Bell ---------- */
const GlassAudio = {
  ctx: null,
  humNodes: null,

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  },

  startWarmHum() {
    this.unlock();
    if (!this.ctx) return;
    this.stopWarmHum(0.05);

    const now = this.ctx.currentTime;
    const masterGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(300, now);
    filter.frequency.exponentialRampToValueAtTime(1450, now + 6.0);

    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.058, now + 5.8);

    // Warm root + fifth + gentle octave shimmer
    const osc1 = this.ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(174.61, now); // F3
    osc1.frequency.exponentialRampToValueAtTime(261.63, now + 6.0); // C4

    const osc2 = this.ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(261.63, now); // C4
    osc2.frequency.exponentialRampToValueAtTime(392.0, now + 6.0); // G4

    const osc3 = this.ctx.createOscillator();
    osc3.type = "triangle";
    osc3.frequency.setValueAtTime(349.23, now); // F4
    osc3.frequency.exponentialRampToValueAtTime(523.25, now + 6.0); // C5

    const g1 = this.ctx.createGain(); g1.gain.value = 0.55;
    const g2 = this.ctx.createGain(); g2.gain.value = 0.35;
    const g3 = this.ctx.createGain(); g3.gain.value = 0.14;

    osc1.connect(g1); g1.connect(filter);
    osc2.connect(g2); g2.connect(filter);
    osc3.connect(g3); g3.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc3.start(now);

    this.humNodes = { masterGain, oscs: [osc1, osc2, osc3] };
  },

  stopWarmHum(fadeSec = 0.22) {
    if (!this.humNodes || !this.ctx) return;
    const { masterGain, oscs } = this.humNodes;
    this.humNodes = null;

    const now = this.ctx.currentTime;
    try {
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(Math.max(0.0001, masterGain.gain.value), now);
      masterGain.gain.exponentialRampToValueAtTime(0.0001, now + fadeSec);
      oscs.forEach((o) => {
        try { o.stop(now + fadeSec + 0.04); } catch (_) {}
      });
    } catch (_) {}
  },

  bellTone(freq, dur = 2.6, vol = 0.065, delay = 0) {
    this.unlock();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const overtone = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const oGain = this.ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now);

    overtone.type = "sine";
    overtone.frequency.setValueAtTime(freq * 2.756, now); // Glass-bell harmonic partial
    oGain.gain.setValueAtTime(0.14, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(gain);
    overtone.connect(oGain);
    oGain.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    overtone.start(now);
    osc.stop(now + dur + 0.06);
    overtone.stop(now + dur + 0.06);
  },

  playFlashChime() {
    this.stopWarmHum(0.16);
    // Bright resonant warm glass-bell chord synced with the flash
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66, 1567.98];
    chord.forEach((freq, idx) => {
      this.bellTone(freq, 2.7, idx === 0 ? 0.075 : 0.052, idx * 0.045);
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

/* ---------- Utilities, Auto-Fit & Scroll Reset ---------- */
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

/* ---------- Typewriter Placeholder (Screen 1 — Unchanged) ---------- */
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
        setTimeout(tick, 1750);
        return;
      }
      setTimeout(tick, 58);
    } else {
      charIdx--;
      els.typewriterText.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % PLACEHOLDERS.length;
        setTimeout(tick, 320);
        return;
      }
      setTimeout(tick, 32);
    }
  }
  tick();
}

function syncPlaceholderVisibility() {
  els.typewriterOverlay.classList.toggle("is-hidden-soft", els.situationInput.value.length > 0);
}

/* ---------- Scenario Detection & Editorial Letter Synthesis ---------- */
function detectScenario(text) {
  const t = text.toLowerCase();
  if (/(pet|dog|cat|passed away|died|loss|grief|funeral|lost my|lost their)/.test(t)) return "loss";
  if (/(apolog|sorry|broke|promise|messed up|forgive|hurt them|let .* down)/.test(t)) return "apology";
  if (/(crush|ask .* out|ask out|date|feelings for|confess|like them)/.test(t)) return "crush";
  if (/(thank|grateful|helped|appreciate|mentor|saved me)/.test(t)) return "gratitude";
  return "general";
}

function craftPersonalizedMessage(sender, recipient, scenarioKey, situation, answers) {
  const textAnswers = answers
    .filter((a) => a && a.type === "text" && a.value.trim())
    .map((a) => a.value.trim().replace(/\.$/, ""));
  const personalLine = textAnswers[0] || "";
  const closingLine = textAnswers[1] || "";

  if (scenarioKey === "loss") {
    const p1 = `${recipient}, I'm holding you so gently in my thoughts today. Losing someone you love leaves a quiet ache that words can't fix, and you don't need to be strong or reply to this right now.`;
    const p2 = `${personalLine ? `I keep thinking about ${personalLine}. ` : ""}${closingLine ? `${closingLine}. ` : "You gave them a life overflowing with love. "}Whenever you want quiet company—or just silence—I'm right here.`;
    return `${p1}\n\n${p2}`;
  }

  if (scenarioKey === "apology") {
    const p1 = `${recipient}, I owe you an honest apology without excuses. ${personalLine ? `${personalLine}.` : "I know my actions hurt your trust, and you didn't deserve that."}`;
    const p2 = `${closingLine ? `Moving forward, I want to ${closingLine.charAt(0).toLowerCase() + closingLine.slice(1)}. ` : "I want to earn back your trust quietly through my actions. "}Please take all the space and time you need—I care about you too much to rush how you feel.`;
    return `${p1}\n\n${p2}`;
  }

  if (scenarioKey === "crush") {
    const p1 = `${recipient}, I wanted to be a little brave and tell you something honestly—spending time with you has quietly become my favorite part of the week.${personalLine ? ` Something I genuinely adore about you is ${personalLine.charAt(0).toLowerCase() + personalLine.slice(1)}.` : ""}`;
    const p2 = `${closingLine ? `${closingLine}. ` : ""}Would you let me take you out sometime soon, just the two of us? Zero pressure either way—I'm just really glad you're in my life.`;
    return `${p1}\n\n${p2}`;
  }

  if (scenarioKey === "gratitude") {
    const p1 = `${recipient}, I didn't want another day to pass without slowing down to thank you properly.${personalLine ? ` I still think about ${personalLine.charAt(0).toLowerCase() + personalLine.slice(1)}.` : ""} You showed up in a way that genuinely stayed with me.`;
    const p2 = `${closingLine ? `I hope you always see ${closingLine.charAt(0).toLowerCase() + closingLine.slice(1)}. ` : ""}Thank you for being the kind of person who makes the world feel softer.`;
    return `${p1}\n\n${p2}`;
  }

  const p1 = `${recipient}, I've been carrying this quietly and wanted to share it with you gently.${personalLine ? ` I've always appreciated ${personalLine.charAt(0).toLowerCase() + personalLine.slice(1)}.` : ""}`;
  const p2 = `You matter deeply to me, and whenever you have the energy to talk—or even just sit with this—I'm here with an open heart. ${closingLine ? `${closingLine}.` : "There's zero rush to reply—I just wanted to leave a little warmth at your door."}`;
  return `${p1}\n\n${p2}`;
}

/* ---------- Screen 3: Dynamic 1-at-a-Time Q&A (Unchanged) ---------- */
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

    if (qObj.type === "mcq") {
      qObj.options.forEach((optText) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `mcq-option${saved === optText ? " is-selected" : ""}`;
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
      input.maxLength = 140;
      input.placeholder = qObj.placeholder || "Write a short sentence...";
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
    showToast("Tap an option that feels closest.");
    return;
  }

  if (state.qIndex < state.questions.length - 1) {
    state.qIndex++;
    renderQuestion("forward");
  } else {
    openScreen4();
  }
}

/* ---------- Screen 4: Advice Carousel & Delayed Link Reveal (Unchanged) ---------- */
function renderAdviceTip(idx) {
  state.tipIndex = idx % state.tips.length;
  const tip = state.tips[state.tipIndex];

  els.adviceSlide.classList.add("is-swapping");
  setTimeout(() => {
    els.adviceTitle.textContent = tip.title;
    els.adviceBody.textContent = tip.body;
    els.adviceSlide.classList.remove("is-swapping");
  }, 160);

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
  }, 4200);
}

function stopAdviceLoop() {
  clearInterval(state.tipTimer);
  clearTimeout(state.linkReadyTimer);
}

function openScreen4() {
  const rn = state.recipientName;
  const sn = state.senderName;

  const message = craftPersonalizedMessage(sn, rn, state.scenarioKey, state.situation, state.answers);
  const compactAnswers = state.answers
    .filter((a) => a && a.value && a.value.trim())
    .map((a) => `${a.q} -> ${a.value.trim()}`);

  state.capsule = {
    sn,
    rn,
    k: state.scenarioKey,
    s: state.situation,
    a: compactAnswers,
    m: message
  };

  const encoded = encodeCapsule(state.capsule);
  const baseUrl = window.location.href.split("#")[0];
  state.shareUrl = `${baseUrl}#thaw=${encoded}`;

  els.readyTitle.textContent = `A little warmth, ready for ${rn}.`;
  els.craftingText.textContent = `Crafting ${rn}'s space...`;
  els.craftingPill.classList.remove("is-hidden");
  els.readyActions.classList.add("is-hidden");

  goToScreen("screen-4");
  startAdviceLoop();

  state.linkReadyTimer = setTimeout(() => {
    els.craftingPill.classList.add("is-hidden");
    els.readyActions.classList.remove("is-hidden");
    fitScreenContent($("screen-4"));
  }, 3500);
}

/* =====================================================================
   SCREEN 5 (UPGRADED): 40% -> 100% WARMTH FLOOD + BRIGHT FLASH HOLD
   ===================================================================== */
function positionWarmthAuraBehindButton() {
  const rect = els.holdRingBtn.getBoundingClientRect();
  if (rect.width > 0) {
    els.warmthAura.style.setProperty("--aura-x", `${rect.left + rect.width / 2}px`);
    els.warmthAura.style.setProperty("--aura-y", `${rect.top + rect.height / 2}px`);
  }
}

function resetWarmthAura(animated = false) {
  els.warmthAura.classList.remove("is-flooding");
  els.warmthAura.classList.toggle("is-resetting", animated);
  els.warmthAura.style.transform = "scale(0.05)";
  els.warmthAura.style.opacity = "0";
}

function crossfadeSanctuaryCue(nextText) {
  if (els.sanctuaryCue.textContent === nextText) return;
  els.sanctuaryCue.classList.add("is-swapping");
  setTimeout(() => {
    els.sanctuaryCue.textContent = nextText;
    els.sanctuaryCue.classList.remove("is-swapping");
  }, 150);
}

function openSanctuary(capsule) {
  state.capsule = capsule;
  state.thawed = false;
  state.chatInitialized = false;
  state.lastCuePhase = -1;

  setTheme("winter");
  resetWarmthAura(false);
  els.thawFlash.classList.remove("is-flashing");

  els.sanctuaryBadgeText.textContent = `A QUIET MOMENT FROM ${capsule.sn.toUpperCase()}`;
  els.sanctuaryTitle.textContent = `${capsule.sn} took a quiet moment to make this just for you, ${capsule.rn}.`;
  setRingProgress(0);
  els.holdLabel.innerHTML = "Press &amp; hold<br/>for 6s";
  els.sanctuaryCue.textContent = "A small pause. Something warm on the other side.";

  goToScreen("screen-5");
  requestAnimationFrame(positionWarmthAuraBehindButton);
}

function setRingProgress(frac) {
  const clamped = Math.max(0, Math.min(1, frac));
  els.ringProgress.style.opacity = clamped > 0 ? "1" : "0";
  els.ringProgress.style.strokeDashoffset = String(RING_CIRC * (1 - clamped));
}

function startHold(e) {
  if (state.thawed || state.isHolding) return;
  if (e && e.cancelable) e.preventDefault();

  positionWarmthAuraBehindButton();
  els.warmthAura.classList.remove("is-resetting", "is-flooding");

  state.isHolding = true;
  state.holdStart = performance.now();
  state.lastCuePhase = -1;
  els.holdRingBtn.classList.add("is-holding");
  els.holdZone.classList.add("is-holding");

  GlassAudio.startWarmHum();
  tickHold();
}

function tickHold() {
  if (!state.isHolding) return;
  const elapsed = performance.now() - state.holdStart;
  const progress = Math.min(1, elapsed / HOLD_MS);
  const remaining = Math.max(0, (HOLD_MS - elapsed) / 1000);

  setRingProgress(progress);
  els.holdLabel.innerHTML = `${remaining.toFixed(1)}s<span class="hold-sub-cue">holding</span>`;

  // 0.0s -> 5.9s: Expand warmth-aura smoothly from scale(0.05) up to scale(0.42) (~40% of screen)
  const auraScale = 0.05 + progress * 0.37;
  const auraOpacity = Math.min(0.86, 0.14 + progress * 0.72);
  els.warmthAura.style.transform = `scale(${auraScale.toFixed(4)})`;
  els.warmthAura.style.opacity = auraOpacity.toFixed(3);

  // Crossfade prompt text every 2 seconds
  const cuePhase = elapsed < 2000 ? 0 : elapsed < 4000 ? 1 : 2;
  if (cuePhase !== state.lastCuePhase) {
    state.lastCuePhase = cuePhase;
    const cues = [
      "Hold steady... letting the noise fade",
      "Warmth building... take a slow breath",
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

  GlassAudio.stopWarmHum(0.24);

  if (!state.thawed) {
    setRingProgress(0);
    resetWarmthAura(!silent);
    els.holdLabel.innerHTML = "Press &amp; hold<br/>for 6s";
    els.sanctuaryCue.classList.remove("is-swapping");
    els.sanctuaryCue.textContent = silent
      ? "A small pause. Something warm on the other side."
      : "Hold gently for the full 6 seconds to open.";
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

  // 1. Instant 40% -> 100% warmth flood (scale 0.42 -> 1.4 in 0.35s)
  els.warmthAura.classList.add("is-flooding");

  // 2. Sync bright resonant glass-bell chime + 0.6s full-screen flash
  GlassAudio.playFlashChime();
  els.thawFlash.classList.remove("is-flashing");
  void els.thawFlash.offsetWidth; // Force reflow for clean animation restart
  els.thawFlash.classList.add("is-flashing");

  // 3. Switch theme to sunset & reveal Screen 6A right under the flash peak (~250ms)
  setTimeout(() => {
    setTheme("sunset");
    populateSunsetReveal(state.capsule);
    goToScreen("screen-6a");
    resetWarmthAura(false);
  }, 250);

  setTimeout(() => {
    els.thawFlash.classList.remove("is-flashing");
  }, 660);
}

/* =====================================================================
   SCREEN 6A (UPGRADED): SUNSET KEEPSAKE + CANVAS PNG DOWNLOAD
   ===================================================================== */
function populateSunsetReveal(capsule) {
  els.revealFrom.textContent = `FROM ${capsule.sn.toUpperCase()}, WITH CARE`;
  els.revealSignoffName.textContent = capsule.sn;
  els.revealChatInput.value = "";

  // Render editorial paragraphs cleanly
  els.revealBody.innerHTML = "";
  const paragraphs = (capsule.m || "").split(/\n\n+/).filter(Boolean);
  paragraphs.forEach((para) => {
    const p = document.createElement("p");
    p.textContent = para;
    els.revealBody.appendChild(p);
  });

  // Reset affirmation pill states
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

  // Warm Sunset Gradient Backdrop
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#FFF8F1");
  bg.addColorStop(0.55, "#FFEDD5");
  bg.addColorStop(1, "#FED7AA");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft Ambient Peach Glows
  const glow1 = ctx.createRadialGradient(220, 220, 40, 220, 220, 460);
  glow1.addColorStop(0, "rgba(251, 146, 60, 0.28)");
  glow1.addColorStop(1, "rgba(251, 146, 60, 0)");
  ctx.fillStyle = glow1;
  ctx.fillRect(0, 0, W, H);

  const glow2 = ctx.createRadialGradient(880, 1120, 40, 880, 1120, 480);
  glow2.addColorStop(0, "rgba(249, 115, 22, 0.22)");
  glow2.addColorStop(1, "rgba(249, 115, 22, 0)");
  ctx.fillStyle = glow2;
  ctx.fillRect(0, 0, W, H);

  // Top Golden Seal
  ctx.beginPath();
  ctx.arc(W / 2, 138, 36, 0, Math.PI * 2);
  ctx.fillStyle = "#FFEDD5";
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(249, 115, 22, 0.32)";
  ctx.stroke();

  ctx.fillStyle = "#EA580C";
  ctx.font = "600 32px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("✦", W / 2, 140);

  // Keepsake Heading
  ctx.fillStyle = "#3A2318";
  ctx.font = "500 44px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("A little warmth, just for you.", W / 2, 220);

  // Glass Letter Card
  const cardX = 86;
  const cardY = 276;
  const cardW = W - 172;
  const cardH = 910;

  ctx.save();
  ctx.shadowColor = "rgba(194, 65, 12, 0.14)";
  ctx.shadowBlur = 46;
  ctx.shadowOffsetY = 20;
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.fillStyle = "rgba(255, 253, 250, 0.94)";
  ctx.fill();
  ctx.restore();

  ctx.lineWidth = 2;
  ctx.strokeStyle = "rgba(255, 240, 224, 0.98)";
  drawRoundedRect(ctx, cardX, cardY, cardW, cardH, 38);
  ctx.stroke();

  // Warm Top Accent Line Inside Card
  const barGrad = ctx.createLinearGradient(cardX, cardY, cardX + cardW, cardY);
  barGrad.addColorStop(0, "rgba(253, 186, 116, 0.2)");
  barGrad.addColorStop(0.5, "#F97316");
  barGrad.addColorStop(1, "rgba(253, 186, 116, 0.2)");
  ctx.fillStyle = barGrad;
  ctx.fillRect(cardX + 38, cardY, cardW - 76, 6);

  // Card Meta Label
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#EA580C";
  ctx.font = "700 22px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText(`FROM ${sn.toUpperCase()}, WITH CARE`, cardX + 64, cardY + 78);

  // Wrapped Letter Text
  ctx.fillStyle = "#3A2318";
  ctx.font = "400 32px -apple-system, BlinkMacSystemFont, sans-serif";
  const lines = wrapCanvasText(ctx, m, cardW - 128);
  let y = cardY + 150;
  const lineH = 49;
  const maxLines = 12;
  lines.slice(0, maxLines).forEach((line) => {
    if (line === "") {
      y += 22;
    } else {
      ctx.fillText(line, cardX + 64, y);
      y += lineH;
    }
  });

  // Signature Block
  const sigY = cardY + cardH - 124;
  ctx.fillStyle = "#9E745E";
  ctx.font = "400 25px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("Always in your corner,", cardX + 64, sigY);

  ctx.fillStyle = "#9A3412";
  ctx.font = "italic 500 44px Georgia, serif";
  ctx.fillText(sn, cardX + 64, sigY + 54);

  // Footer Watermark
  ctx.textAlign = "center";
  ctx.fillStyle = "#9E745E";
  ctx.font = "500 24px -apple-system, BlinkMacSystemFont, sans-serif";
  ctx.fillText("✦ thaw.   •   made for being human.", W / 2, H - 72);

  // Trigger Download
  const safeName = (rn || "keepsake").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const link = document.createElement("a");
  link.download = `thaw-${safeName}-keepsake.png`;
  link.href = canvas.toDataURL("image/png");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  showToast("Sunset keepsake saved!");
}

/* =====================================================================
   SCREEN 6B (UPGRADED): FLAGSHIP APPLE-GRADE WARM AI COMPANION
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

  if (role === "ai") {
    const tag = document.createElement("div");
    tag.className = "bubble__ai-tag";
    tag.innerHTML = `<span aria-hidden="true">✦</span><span>Thaw Companion</span>`;
    const body = document.createElement("div");
    body.className = "bubble__text";
    body.textContent = text;
    bubble.appendChild(tag);
    bubble.appendChild(body);
  } else {
    bubble.textContent = text;
  }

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
    <div class="bubble__ai-tag"><span aria-hidden="true">✦</span><span>Thaw Companion</span></div>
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
  const scenario = SCENARIOS[capsule.k] || SCENARIOS.general;
  const chips = scenario.starterChips || SCENARIOS.general.starterChips;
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
  const sn = capsule.sn;
  const rn = capsule.rn;
  if (capsule.k === "loss") {
    return `Hi ${rn}. I'm so sorry for what you're carrying right now. ${sn} put this together so you'd feel supported without any pressure to text back. Everything here stays completely private between us.`;
  }
  if (capsule.k === "apology") {
    return `Hi ${rn}. Receiving an apology from ${sn} can stir up mixed feelings—relief, hurt, or needing space. Nothing you type here is sent back to them. I can help you process or draft a gentle boundary.`;
  }
  if (capsule.k === "crush") {
    return `Hi ${rn}—that took real courage from ${sn}! Take a breath and notice how you genuinely feel. Everything here stays private; I can help you craft a warm yes, a playful reply, or a kind, honest no.`;
  }
  return `Hi ${rn}. ${sn} shared this with a lot of care for you, and everything we talk about here stays private on your screen. I already have the context—no need to explain the backstory.`;
}

function buildContextAwareReply(userMsg, capsule) {
  const t = userMsg.toLowerCase();
  const sn = capsule.sn;
  const rn = capsule.rn;

  if (/(down gently|let them down|gentle no|not interested|friends)/.test(t)) {
    return `Here is a warm, honest way to reply to ${sn} without making it awkward:\n\n"Thank you for being so brave and kind—this genuinely meant a lot to read. I really value you, though I see us best as friends and wanted to be honest with you."`;
  }

  if (/(space|time|not ready|boundary|overwhelm|pause|later)/.test(t)) {
    return `It's completely fair to take your time, ${rn}. Here's a gentle boundary you could send ${sn}:\n\n"Thank you for making this for me—I read every word. I need a little quiet space to sit with it, and I'll reach back out when I'm ready."`;
  }

  if (/(yes|reply|respond|say back|text back|write|draft|follow-up)/.test(t)) {
    if (capsule.k === "crush") {
      return `Here are two natural ways to reply to ${sn}:\n\n• Warm & excited: "This genuinely made my whole week. I'd really love that—when are you free?"\n• Curious & easygoing: "You made me smile so much reading this. Let's grab coffee soon and talk!"`;
    }
    if (capsule.k === "apology") {
      return `Two grounded ways to reply to ${sn}:\n\n• Open to talking: "Thank you for owning up to this without excuses. I appreciate it—can we talk tomorrow?"\n• Needing space: "I'm glad you apologized, though I'm still hurt and need a couple days before we talk."`;
    }
    return `Here are two gentle replies you could send ${sn}:\n\n• Warm: "Reading this really meant a lot to me. Thank you for being so thoughtful."\n• Short & honest: "Thank you for this—I don't have many words right now, but I really appreciate you."`;
  }

  if (/(vent|feel|sad|hurt|cry|confused|nervous|happy|touched|anxious|sort)/.test(t)) {
    return `Thank you for being honest about that, ${rn}. Whatever you're feeling after reading ${sn}'s note makes complete sense. You can let it all out here—what part of their note hit you the strongest?`;
  }

  return `I hear you, ${rn}. Knowing what ${sn} shared with you, you don't have to rush into the "perfect" reaction. Tell me if you want to vent freely, set a gentle boundary, or get 2 short reply drafts you can tweak.`;
}

function ensureChatInitialized() {
  if (state.chatInitialized) return;
  state.chatInitialized = true;
  els.chatThread.innerHTML = "";
  els.crisisBanner.classList.add("is-hidden");
  renderStarterChips(state.capsule);
  appendBubble(buildCompanionWelcome(state.capsule), "ai");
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
  els.revealChatInput.value = "";
  els.chatPageInput.value = "";

  const typingRow = appendTypingIndicator();
  await new Promise((r) => setTimeout(r, 620));

  const reply = buildContextAwareReply(msg, state.capsule);
  typingRow.remove();
  appendBubble(reply, "ai");
}

/* ---------- Hash Routing (Loads Shared #thaw=... Directly into Screen 5) ---------- */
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
      showToast("That link looks incomplete—starting fresh.");
    }
  }
  setTheme("winter");
  resetWarmthAura(false);
  goToScreen("screen-1");
}

/* ---------- Event Wiring ---------- */
els.brandBtn.addEventListener("click", () => {
  if (window.location.hash.startsWith("#thaw=")) {
    history.replaceState(null, "", window.location.href.split("#")[0]);
  }
  setTheme("winter");
  resetWarmthAura(false);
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
    showToast("Share a few words about what's on your mind.");
    els.situationInput.focus();
    return;
  }
  state.situation = val;
  state.scenarioKey = detectScenario(val);
  state.questions = SCENARIOS[state.scenarioKey].questions;
  state.tips = SCENARIOS[state.scenarioKey].tips;
  state.qIndex = 0;
  state.answers = [];
  goToScreen("screen-2");
});

els.s2BackBtn.addEventListener("click", () => goToScreen("screen-1"));

els.s2ContinueBtn.addEventListener("click", () => {
  const sn = els.senderNameInput.value.trim();
  const rn = els.recipientNameInput.value.trim();
  if (!sn || !rn) {
    showToast("Please enter both your name and their name.");
    (!sn ? els.senderNameInput : els.recipientNameInput).focus();
    return;
  }
  state.senderName = sn;
  state.recipientName = rn;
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
    }, 4200);
  });
});

els.copyLinkPill.addEventListener("click", async () => {
  const ok = await copyToClipboard(state.shareUrl);
  showToast(ok ? "Custom link copied to clipboard" : "Tap Preview to open their space");
});

els.previewSpaceBtn.addEventListener("click", () => {
  const encoded = encodeCapsule(state.capsule);
  history.replaceState(null, "", `#thaw=${encoded}`);
  openSanctuary(state.capsule);
});

// Unified Android Touch / Pointer Hold Handling (Screen 5)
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

// Screen 6A Interactions (Affirmation pills, Save Keepsake PNG, Bottom Chat Composer)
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
  if (state.screenId === "screen-5") positionWarmthAuraBehindButton();
});

// Boot
startTypewriter();
checkUrlHash();
