/* ==========================================================================
   The Journaling Advent Calendar — Interactive Logic
   Green · Red · Pink · White · Cream Edition
   ========================================================================== */

(() => {
  'use strict';

  /* ---------- 24 Original Soulful December Journaling Prompts ---------- */
  const PROMPTS = [
    {
      q: 'Which ordinary day from this year quietly turned out to be your favourite?',
      d: 'Walk back through it slowly from morning light to bedtime. Notice the tiny details — what you wore, what you drank, who made you smile, and why that day still feels warm in your chest.'
    },
    {
      q: 'What is something small that made your everyday life noticeably gentler this year?',
      d: 'It could be a song, a mug, a morning walk, a habit, or a boundary you finally kept. Describe how it shows up in your day and how you want to protect it.'
    },
    {
      q: 'How do you honestly feel about the person you are right now?',
      d: 'Write without editing or polishing your thoughts. Speak to yourself the way you would speak to someone you deeply love — with curiosity, tenderness, and zero judgment.'
    },
    {
      q: 'Who entered — or re-entered — your life this year and shifted your world?',
      d: 'Write them an unsent letter about what their presence taught you or softened in you. Say the things that rarely make it into everyday conversation.'
    },
    {
      q: 'If nobody were watching or keeping score, what would you dare to try next?',
      d: 'Write the word “Try” at the top and list everything that tugs at your curiosity. Circle one tiny experiment you could begin before winter ends.'
    },
    {
      q: 'Look slowly around the room you are in. What does your space say about this season of your life?',
      d: 'Notice what feels cosy, what feels unfinished, and what objects hold stories. If this room were a chapter in a book, what would you title it?'
    },
    {
      q: 'What plot twist this year did you never see coming?',
      d: 'Tell it like a short story with a beginning, a turning point, and where you are standing now. What surprised you most about how you handled it?'
    },
    {
      q: 'What does December feel like in your body and your memories?',
      d: 'Close your eyes for a breath and gather the scents, lights, sounds, and people tied to this month. Compare how December felt when you were a child with how it feels today.'
    },
    {
      q: 'Who is the person around whom your shoulders drop and you feel most like yourself?',
      d: 'Describe the rhythm of being with them — the jokes, the silences, the way you talk. What parts of you come alive in their company?'
    },
    {
      q: 'Which place you visited or discovered this year stayed painted in your mind?',
      d: 'Describe it with all five senses so vividly that someone else could step straight into the scene. What version of you showed up there?'
    },
    {
      q: 'What do you want to invite more of into the coming year?',
      d: 'Think beyond goals — think of feelings, textures, mornings, conversations, and rhythms. Why does your heart feel hungry for more of this right now?'
    },
    {
      q: 'What quiet weight are you still carrying that does not need to follow you into January?',
      d: 'Name it gently on paper. You do not have to solve it tonight — sometimes setting a heavy bag down for five minutes is enough to breathe again.'
    },
    {
      q: 'What are you deeply proud of this year, even if nobody else applauded for it?',
      d: 'Think of the invisible courage: a hard decision, a quiet boundary, a day you kept going anyway. Tell the full story of that moment.'
    },
    {
      q: 'If time and money paused for a week, where would you wake up tomorrow?',
      d: 'Plan your very first day there from sunrise to midnight — the breakfast, the streets, the company, and the one small souvenir you would bring home.'
    },
    {
      q: 'Walk through your current mornings. Do they belong to you, or to your rush?',
      d: 'Describe the first thirty minutes after you wake up. If you could redesign just ten of those minutes to feel peaceful and yours, what would change?'
    },
    {
      q: 'Which conversation from this year still echoes in your mind?',
      d: 'Write down what you remember being said — and then write a few lines imagining what the other person might have been feeling underneath their words.'
    },
    {
      q: 'What version of yourself from earlier this year deserves a little extra grace today?',
      d: 'Picture yourself a few months ago doing the best you could with what you knew then. Write a brief note of kindness back to that self.'
    },
    {
      q: 'When did you step past your comfort zone this year — by choice or by surprise?',
      d: 'Recall the flutter in your stomach right before, and the quiet relief right after. What proof did that experience give you about your own resilience?'
    },
    {
      q: 'Picture a wonderfully ordinary Tuesday one year from now. What does it look like?',
      d: 'Describe the morning light, the work you do, the food on the table, the people nearby, and the feeling you carry as you turn off the lamp at night.'
    },
    {
      q: 'What is something you wish you could tell the people who raised you?',
      d: 'Write it as a gentle dialogue or an honest letter — gratitude, questions, or unspoken truths. Let the page hold whatever wants to come out.'
    },
    {
      q: 'What old habit, expectation, or belief did you finally outgrow this year?',
      d: 'Write about what it used to protect you from, how you noticed it no longer fit, and how the air feels now that you have set it down.'
    },
    {
      q: 'What promise did you make to yourself this year that got tucked into a drawer?',
      d: 'Look at it kindly without guilt. Does it still matter to you? If yes, what is one gentle five-minute step you could take before December 31?'
    },
    {
      q: 'List ten specific moments, people, or tiny mercies you are grateful for this year.',
      d: 'Skip the broad clichés and get wonderfully specific — the exact laugh, the exact cup of coffee, the exact message that arrived right on time.'
    },
    {
      q: 'You made it to Christmas Eve. Pause and look how far you have walked.',
      d: 'Write a heartfelt thank-you note to yourself — both to the version of you who opened Envelope 1, and to the person stepping warmly into the new year ahead.'
    }
  ];

  /* ---------- Storage Keys & State ---------- */
  const STORAGE_KEYS = {
    answers: 'advent_journal_answers_v1',
    opened: 'advent_journal_opened_v1',
    sound: 'advent_journal_sound_v1',
    unlockAll: 'advent_journal_unlock_all_v1'
  };

  const state = {
    answers: loadJson(STORAGE_KEYS.answers, {}),
    opened: loadJson(STORAGE_KEYS.opened, {}),
    soundOn: loadJson(STORAGE_KEYS.sound, true),
    unlockAll: false,
    activeDay: null,
    dirty: false,
    isWide: false,
    timerSeconds: 300,
    timerInterval: null,
    recognition: null,
    isRecording: false,
    countdownInterval: null,
    toastTimer: null
  };

  // Check URL ?unlock=all or stored preference
  const params = new URLSearchParams(window.location.search);
  if (params.get('unlock') === 'all' || loadJson(STORAGE_KEYS.unlockAll, false) === true) {
    state.unlockAll = true;
  }

  /* ---------- DOM Elements ---------- */
  const el = {
    snowCanvas: document.getElementById('snowCanvas'),
    fairyLights: document.getElementById('fairyLights'),
    treeStarBtn: document.getElementById('treeStarBtn'),
    desk: document.getElementById('desk'),
    statusLine: document.getElementById('statusLine'),
    progressText: document.getElementById('progressText'),
    progressBar: document.getElementById('progressBar'),
    entriesBtn: document.getElementById('entriesBtn'),
    entriesCount: document.getElementById('entriesCount'),
    soundBtn: document.getElementById('soundBtn'),
    soundIconOn: document.getElementById('soundIconOn'),
    soundIconOff: document.getElementById('soundIconOff'),
    unlockToggleBtn: document.getElementById('unlockToggleBtn'),
    unlockToggleLabel: document.getElementById('unlockToggleLabel'),
    cardOverlay: document.getElementById('cardOverlay'),
    tornCardWrap: document.querySelector('.torn-card-wrap'),
    tornCard: document.getElementById('tornCard'),
    cardCloseBtn: document.getElementById('cardCloseBtn'),
    dayLabel: document.getElementById('dayLabel'),
    savedIndicator: document.getElementById('savedIndicator'),
    prevDayBtn: document.getElementById('prevDayBtn'),
    nextDayBtn: document.getElementById('nextDayBtn'),
    questionText: document.getElementById('questionText'),
    directionText: document.getElementById('directionText'),
    cardActions: document.getElementById('cardActions'),
    writeBtn: document.getElementById('writeBtn'),
    writeArea: document.getElementById('writeArea'),
    answerInput: document.getElementById('answerInput'),
    expandBtn: document.getElementById('expandBtn'),
    dictateBtn: document.getElementById('dictateBtn'),
    timerBtn: document.getElementById('timerBtn'),
    timerLabel: document.getElementById('timerLabel'),
    wordCount: document.getElementById('wordCount'),
    saveAnswerBtn: document.getElementById('saveAnswerBtn'),
    savePdfBtn: document.getElementById('savePdfBtn'),
    writeStatus: document.getElementById('writeStatus'),
    confirmOverlay: document.getElementById('confirmOverlay'),
    confirmSaveBtn: document.getElementById('confirmSaveBtn'),
    confirmKeepBtn: document.getElementById('confirmKeepBtn'),
    confirmDiscardBtn: document.getElementById('confirmDiscardBtn'),
    entriesOverlay: document.getElementById('entriesOverlay'),
    entriesCloseBtn: document.getElementById('entriesCloseBtn'),
    entriesSub: document.getElementById('entriesSub'),
    entriesEmpty: document.getElementById('entriesEmpty'),
    entriesGrid: document.getElementById('entriesGrid'),
    exportAllPdfBtn: document.getElementById('exportAllPdfBtn'),
    backupJsonBtn: document.getElementById('backupJsonBtn'),
    restoreJsonBtn: document.getElementById('restoreJsonBtn'),
    restoreFileInput: document.getElementById('restoreFileInput'),
    toast: document.getElementById('toast')
  };

  /* ---------- Utility Helpers ---------- */
  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function countWords(text) {
    const trimmed = (text || '').trim();
    if (!trimmed) return 0;
    return trimmed.split(/\s+/).length;
  }

  function formatNiceDate(iso) {
    try {
      const d = iso ? new Date(iso) : new Date();
      return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
    } catch {
      return 'December';
    }
  }

  function showToast(msg, duration = 2900) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      el.toast.classList.remove('show');
    }, duration);
  }

  /* ---------- Date & Unlock Logic ---------- */
  function getCalendarInfo() {
    const now = new Date();
    const month = now.getMonth(); // 11 = December
    const date = now.getDate();

    if (month === 11) {
      if (date >= 25) {
        return { mode: 'after', maxNaturalDay: 24, todayDay: null };
      }
      return { mode: 'december', maxNaturalDay: Math.min(24, Math.max(1, date)), todayDay: Math.min(24, date) };
    }
    // Outside December: Day 1 open by default so visitors can experience immediately,
    // and they can click "Unlock all 24" to explore every envelope anytime.
    return { mode: 'offseason', maxNaturalDay: 1, todayDay: 1 };
  }

  function isDayUnlocked(day) {
    if (state.unlockAll) return true;
    const info = getCalendarInfo();
    return day <= info.maxNaturalDay;
  }

  function getUnlockedDays() {
    const days = [];
    for (let d = 1; d <= 24; d++) {
      if (isDayUnlocked(d)) days.push(d);
    }
    return days;
  }

  function msUntilTomorrow() {
    const now = new Date();
    const tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0, 0);
    return Math.max(0, tomorrow.getTime() - now.getTime());
  }

  function formatCountdown(ms) {
    const totalMinutes = Math.ceil(ms / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    if (hours <= 0) return `${minutes}m`;
    return `${hours}h ${minutes}m`;
  }

  /* ---------- Procedural Web Audio Engine (Zero External Audio Files) ---------- */
  const Sound = (() => {
    let ctx = null;

    function ensureCtx() {
      if (!state.soundOn) return null;
      if (!ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playPaperRustle(volume = 0.08, duration = 0.14) {
      const c = ensureCtx();
      if (!c) return;
      const sampleCount = Math.floor(c.sampleRate * duration);
      const buffer = c.createBuffer(1, sampleCount, c.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < sampleCount; i++) {
        const env = Math.sin((i / sampleCount) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = c.createBufferSource();
      src.buffer = buffer;

      const filter = c.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 1850;
      filter.Q.value = 1.4;

      const gain = c.createGain();
      gain.gain.setValueAtTime(volume, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
    }

    function playBell(freq, delay = 0, duration = 0.9, vol = 0.055) {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime + delay;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(vol, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    return {
      envelopeOpen() {
        playPaperRustle(0.11, 0.2);
        playBell(587.33, 0.08, 0.8, 0.045); // D5
        playBell(880.0, 0.17, 1.0, 0.038);  // A5
      },
      lockedTap() {
        playPaperRustle(0.05, 0.09);
        playBell(329.63, 0.02, 0.25, 0.03);
      },
      save() {
        playBell(523.25, 0, 0.65, 0.045);   // C5
        playBell(659.25, 0.1, 0.75, 0.045); // E5
        playBell(783.99, 0.2, 0.95, 0.045); // G5
      },
      starWish() {
        const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
        notes.forEach((f, idx) => playBell(f, idx * 0.075, 1.15, 0.04));
      },
      timerDone() {
        playBell(659.25, 0, 1.1, 0.055);
        playBell(783.99, 0.22, 1.2, 0.055);
        playBell(1046.5, 0.44, 1.5, 0.05);
      }
    };
  })();

  /* ---------- Fairy Lights SVG Garland (Green, Red, Pink, White, Cream) ---------- */
  function renderFairyLights() {
    const svg = el.fairyLights;
    if (!svg) return;
    const width = 1440;
    const bulbsCount = 22;
    const step = width / bulbsCount;
    const colors = [
      { fill: '#FFFDF7', glow: '#F7E7C8' }, // White-cream
      { fill: '#2B704C', glow: '#53A67B' }, // Evergreen
      { fill: '#C22633', glow: '#E65C68' }, // Festive Red
      { fill: '#E885A0', glow: '#F7B7C8' }, // Blush Pink
      { fill: '#F7E8CE', glow: '#FFEBC8' }  // Warm Cream
    ];

    let wirePath = `M 0 12`;
    let bulbsMarkup = '';

    for (let i = 0; i < bulbsCount; i++) {
      const x1 = i * step;
      const x2 = (i + 1) * step;
      const midX = (x1 + x2) / 2;
      const sagY = 30 + (i % 2 === 0 ? 5 : 2);
      wirePath += ` Q ${midX.toFixed(1)} ${sagY.toFixed(1)} ${x2.toFixed(1)} 12`;

      const palette = colors[i % colors.length];
      const bx = midX;
      const by = sagY - 6;
      const cls = `light-bulb b${(i % 4) + 1}`;

      bulbsMarkup += `
        <g class="${cls}" style="color:${palette.glow}">
          <rect x="${(bx - 3).toFixed(1)}" y="${(by - 2).toFixed(1)}" width="6" height="5" rx="1.2" fill="#8C735B" />
          <ellipse cx="${bx.toFixed(1)}" cy="${(by + 9).toFixed(1)}" rx="5.2" ry="7.4" fill="${palette.fill}" stroke="rgba(42,31,31,0.12)" stroke-width="0.7" />
          <ellipse cx="${(bx - 1.5).toFixed(1)}" cy="${(by + 7).toFixed(1)}" rx="1.5" ry="2.6" fill="#FFFFFF" opacity="0.6" />
        </g>
      `;
    }

    svg.innerHTML = `
      <path d="${wirePath}" fill="none" stroke="#9F8469" stroke-width="1.35" opacity="0.75" />
      ${bulbsMarkup}
    `;
  }

  /* ---------- Realistic Multi-Layer Snowfall Canvas ---------- */
  const Snow = (() => {
    const canvas = el.snowCanvas;
    const ctx = canvas.getContext('2d');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let flakes = [];
    let sparkles = [];
    let sprites = [];
    let width = window.innerWidth;
    let height = window.innerHeight;
    let pointerX = 0.5;
    let rafId = null;

    function createFlakeSprite(size, crystalline) {
      const c = document.createElement('canvas');
      const pad = 4;
      c.width = size + pad * 2;
      c.height = size + pad * 2;
      const g = c.getContext('2d');
      const cx = c.width / 2;
      const cy = c.height / 2;
      const r = size / 2;

      if (crystalline) {
        g.strokeStyle = 'rgba(255, 253, 249, 0.96)';
        g.lineWidth = Math.max(1, size * 0.08);
        g.lineCap = 'round';
        for (let i = 0; i < 6; i++) {
          const ang = (i * Math.PI) / 3;
          const x2 = cx + Math.cos(ang) * r;
          const y2 = cy + Math.sin(ang) * r;
          g.beginPath();
          g.moveTo(cx, cy);
          g.lineTo(x2, y2);
          g.stroke();

          // Tiny delicate crystal branches
          const bx = cx + Math.cos(ang) * (r * 0.62);
          const by = cy + Math.sin(ang) * (r * 0.62);
          const bLen = r * 0.28;
          g.beginPath();
          g.moveTo(bx, by);
          g.lineTo(bx + Math.cos(ang + 0.6) * bLen, by + Math.sin(ang + 0.6) * bLen);
          g.moveTo(bx, by);
          g.lineTo(bx + Math.cos(ang - 0.6) * bLen, by + Math.sin(ang - 0.6) * bLen);
          g.stroke();
        }
      } else {
        const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.96)');
        grad.addColorStop(0.55, 'rgba(255, 250, 245, 0.72)');
        grad.addColorStop(1, 'rgba(255, 250, 245, 0)');
        g.fillStyle = grad;
        g.beginPath();
        g.arc(cx, cy, r, 0, Math.PI * 2);
        g.fill();
      }
      return c;
    }

    function initSprites() {
      sprites = [
        createFlakeSprite(18, true),
        createFlakeSprite(13, true),
        createFlakeSprite(10, false),
        createFlakeSprite(7, false)
      ];
    }

    function spawnFlake(randomY = false) {
      const isCrystal = Math.random() < 0.34;
      const spriteIdx = isCrystal ? (Math.random() < 0.5 ? 0 : 1) : (Math.random() < 0.55 ? 2 : 3);
      const scale = isCrystal ? 0.65 + Math.random() * 0.75 : 0.6 + Math.random() * 0.85;
      return {
        x: Math.random() * width,
        y: randomY ? Math.random() * height : -24 - Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.35,
        vy: 0.38 + Math.random() * 0.85,
        swayAmp: 0.25 + Math.random() * 0.55,
        swayFreq: 0.008 + Math.random() * 0.015,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.014,
        alpha: isCrystal ? 0.55 + Math.random() * 0.38 : 0.45 + Math.random() * 0.42,
        spriteIdx,
        scale
      };
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(95, Math.max(40, Math.floor((width * height) / 16000)));
      if (flakes.length < targetCount) {
        while (flakes.length < targetCount) flakes.push(spawnFlake(true));
      } else if (flakes.length > targetCount) {
        flakes.length = targetCount;
      }
    }

    function burstAt(x, y) {
      const palette = ['#FFFDF8', '#F7C8D4', '#D65A79', '#2B704C', '#FBF5EC'];
      for (let i = 0; i < 26; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.2 + Math.random() * 3.8;
        sparkles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.2,
          r: 2 + Math.random() * 3.5,
          life: 1,
          decay: 0.014 + Math.random() * 0.016,
          color: palette[i % palette.length]
        });
      }
    }

    function tick() {
      ctx.clearRect(0, 0, width, height);
      const breeze = (pointerX - 0.5) * 0.45;

      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.phase += f.swayFreq;
        f.x += f.vx + Math.sin(f.phase) * f.swayAmp + breeze;
        f.y += f.vy;
        f.rot += f.rotSpeed;

        if (f.y > height + 30) {
          flakes[i] = spawnFlake(false);
          continue;
        }
        if (f.x < -30) f.x = width + 24;
        if (f.x > width + 30) f.x = -24;

        const sp = sprites[f.spriteIdx];
        const drawW = sp.width * f.scale;
        const drawH = sp.height * f.scale;
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.translate(f.x, f.y);
        ctx.rotate(f.rot);
        ctx.drawImage(sp, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      // Celebratory star sparkles
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const s = sparkles[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;
        s.life -= s.decay;
        if (s.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafId = requestAnimationFrame(tick);
    }

    function start() {
      initSprites();
      resize();
      window.addEventListener('resize', resize);
      window.addEventListener('mousemove', (e) => {
        pointerX = e.clientX / Math.max(1, width);
      }, { passive: true });

      if (reducedMotion) {
        // Draw one peaceful static snow frame
        tick();
        cancelAnimationFrame(rafId);
      } else {
        tick();
      }
    }

    return { start, burstAt };
  })();

  /* ---------- Envelope Desk Scatter Layout ---------- */
  const PAPER_STYLES = ['paper-cream', 'paper-white', 'paper-pink', 'paper-sage'];
  const SEAL_PAIRS = {
    'paper-cream': ['seal-red', 'seal-green', 'seal-pink'],
    'paper-white': ['seal-red', 'seal-pink', 'seal-green'],
    'paper-pink': ['seal-red', 'seal-green'],
    'paper-sage': ['seal-red', 'seal-pink', 'seal-green']
  };

  function computeDesktopPositions(W, H) {
    const rand = mulberry32(20261224);
    const cols = 6;
    const rows = 4;
    // Fuller, taller classic letter proportions matching the original site (~186x136)
    const envW = Math.min(188, Math.max(146, W * 0.176));
    const envH = Math.round(envW * 0.735);
    const padX = 10;
    const padY = 12;
    const cellW = (W - padX * 2 - envW) / (cols - 1);
    const cellH = (H - padY * 2 - envH) / (rows - 1);

    // Shuffle days 1..24 across the 6x4 cells so hunting for today's number is fun
    const slots = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        slots.push({ r, c });
      }
    }
    for (let i = slots.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [slots[i], slots[j]] = [slots[j], slots[i]];
    }

    // Lush overlapping pile of envelopes with organic tilt while keeping every wax seal 100% uncovered
    const positions = [];
    const placedCenters = [];

    for (let day = 1; day <= 24; day++) {
      const slot = slots[day - 1];
      let best = null;

      for (let attempt = 0; attempt < 20; attempt++) {
        const jitterX = (rand() - 0.5) * Math.min(46, cellW * 0.36);
        const jitterY = (rand() - 0.5) * Math.min(28, cellH * 0.28);
        const x = Math.max(6, Math.min(W - envW - 6, padX + slot.c * cellW + jitterX));
        const y = Math.max(6, Math.min(H - envH - 6, padY + slot.r * cellH + jitterY));
        const cx = x + envW / 2;
        const cy = y + envH * 0.53;

        let overlapsSeal = false;
        for (const pc of placedCenters) {
          if (Math.abs(cx - pc.cx) < envW * 0.58 && Math.abs(cy - pc.cy) < envH * 0.72) {
            overlapsSeal = true;
            break;
          }
        }
        best = { x, y, cx, cy };
        if (!overlapsSeal) break;
      }

      placedCenters.push({ cx: best.cx, cy: best.cy });
      const rot = (rand() - 0.5) * 19; // -9.5deg to +9.5deg natural letter scatter
      const z = 10 + Math.floor(rand() * 24);
      positions.push({ day, x: best.x, y: best.y, w: envW, h: envH, rot, z });
    }
    return positions;
  }

  function renderDesk() {
    const desk = el.desk;
    const isMobile = window.innerWidth <= 760;
    const info = getCalendarInfo();
    const paperRand = mulberry32(1225);

    const W = desk.clientWidth || 1040;
    const H = Math.max(495, Math.min(565, Math.round(W * 0.49)));
    if (!isMobile) {
      desk.style.height = `${H}px`;
    } else {
      desk.style.height = '';
    }

    const desktopPos = isMobile ? null : computeDesktopPositions(W, H);
    desk.innerHTML = '';

    // Order on mobile: shuffled so the "Can you find it?" hunt is fun everywhere
    const mobileOrder = Array.from({ length: 24 }, (_, i) => i + 1);
    const mRand = mulberry32(20261201);
    for (let i = mobileOrder.length - 1; i > 0; i--) {
      const j = Math.floor(mRand() * (i + 1));
      [mobileOrder[i], mobileOrder[j]] = [mobileOrder[j], mobileOrder[i]];
    }

    const order = isMobile ? mobileOrder : Array.from({ length: 24 }, (_, i) => i + 1);

    order.forEach((day) => {
      const paper = PAPER_STYLES[(day - 1 + Math.floor(paperRand() * 2)) % PAPER_STYLES.length];
      const sealPool = SEAL_PAIRS[paper];
      const seal = sealPool[day % sealPool.length];
      const unlocked = isDayUnlocked(day);
      const answered = Boolean(state.answers[day]?.text?.trim());
      const isToday = !state.unlockAll && info.todayDay === day && !answered;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `envelope ${paper} ${seal} ${unlocked ? 'is-unlocked' : 'is-locked'}`;
      if (answered) btn.classList.add('has-answer');
      if (isToday) btn.classList.add('is-today');
      btn.dataset.day = String(day);
      btn.setAttribute('role', 'listitem');
      btn.setAttribute(
        'aria-label',
        unlocked
          ? `Envelope ${day}${answered ? ', answered' : ''}`
          : `Envelope ${day}, opens on December ${day}`
      );

      if (!isMobile) {
        const p = desktopPos[day - 1];
        btn.style.left = `${p.x.toFixed(1)}px`;
        btn.style.top = `${p.y.toFixed(1)}px`;
        btn.style.width = `${p.w.toFixed(1)}px`;
        btn.style.height = `${p.h.toFixed(1)}px`;
        btn.style.zIndex = String(isToday ? 42 : p.z);
        btn.style.transform = `rotate(${p.rot.toFixed(2)}deg)`;
        btn.dataset.baseRot = p.rot.toFixed(2);
      } else {
        const tinyRot = ((day * 7) % 7) - 3;
        btn.style.transform = `rotate(${tinyRot}deg)`;
        btn.dataset.baseRot = String(tinyRot);
      }

      btn.innerHTML = `
        <span class="env-body">
          <svg class="env-folds" viewBox="0 0 186 136" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 136 L93 66 L186 136" fill="rgba(42,24,24,0.032)" stroke="rgba(42,24,24,0.085)" stroke-width="1" />
            <path d="M0 0 L68 78 M186 0 L118 78" stroke="rgba(42,24,24,0.055)" stroke-width="0.9" />
          </svg>
          <span class="env-flap-wrap">
            <span class="env-flap"></span>
          </span>
          <span class="env-check" aria-hidden="true">✓</span>
        </span>
        <span class="env-seal">
          <svg class="env-heart-svg" viewBox="0 0 56 52" aria-hidden="true">
            <path class="heart-shade" d="M28 50 C26.6 48.9 5.5 34.4 4 19.4 C2.9 9.5 10.3 3.5 18.4 3.5 C23.3 3.5 26.5 6.3 28 9.4 C29.5 6.3 32.7 3.5 37.6 3.5 C45.7 3.5 53.1 9.5 52 19.4 C50.5 34.4 29.4 48.9 28 50 Z" />
            <path class="heart-fill" d="M28 47.6 C26.7 46.5 6.8 32.8 5.4 18.8 C4.4 9.8 11.1 4.4 18.6 4.4 C23.2 4.4 26.4 7 28 10 C29.6 7 32.8 4.4 37.4 4.4 C44.9 4.4 51.6 9.8 50.6 18.8 C49.2 32.8 29.3 46.5 28 47.6 Z" />
            <path d="M28 43.2 C27 42.3 10.8 30.8 9.7 19.1 C8.9 12.1 14 7.8 19.6 7.8 C23.3 7.8 26.1 10 28 12.8 C29.9 10 32.7 7.8 36.4 7.8 C42 7.8 47.1 12.1 46.3 19.1 C45.2 30.8 29 42.3 28 43.2 Z" fill="none" stroke="rgba(255,253,248,0.34)" stroke-width="1.25" />
            <ellipse cx="16.5" cy="12.5" rx="4.2" ry="2.1" transform="rotate(-26 16.5 12.5)" fill="rgba(255,255,255,0.24)" />
          </svg>
          <span class="env-seal-num">${day}</span>
        </span>
      `;

      // Smooth hover lift preserving base rotation
      btn.addEventListener('mouseenter', () => {
        const r = parseFloat(btn.dataset.baseRot || '0');
        btn.style.transform = `translateY(-6px) rotate(${(r * 0.45).toFixed(2)}deg) scale(1.045)`;
      });
      btn.addEventListener('mouseleave', () => {
        const r = parseFloat(btn.dataset.baseRot || '0');
        btn.style.transform = `rotate(${r.toFixed(2)}deg)`;
      });

      btn.addEventListener('click', () => handleEnvelopeClick(day, btn));
      desk.appendChild(btn);
    });
  }

  /* ---------- Status Line, Progress & Toolbar Painting ---------- */
  function renderStatus() {
    const info = getCalendarInfo();
    const answeredCount = Object.values(state.answers).filter((a) => a && a.text && a.text.trim()).length;

    el.entriesCount.textContent = String(answeredCount);
    el.progressText.textContent = `${answeredCount} of 24 reflections`;
    el.progressBar.style.width = `${Math.round((answeredCount / 24) * 100)}%`;

    el.unlockToggleBtn.setAttribute('aria-pressed', String(state.unlockAll));
    el.unlockToggleLabel.textContent = state.unlockAll ? 'All 24 unlocked' : 'Unlock all 24';

    if (state.unlockAll) {
      el.statusLine.innerHTML = `<span class="status-green">Preview mode on — all 24 envelopes are ready to open.</span>`;
      return;
    }

    if (info.mode === 'after') {
      el.statusLine.textContent = 'All 24 envelopes are open. Revisit any reflection whenever you wish.';
      return;
    }

    if (info.mode === 'offseason') {
      el.statusLine.textContent = 'Envelope 1 is open to explore today — or click “Unlock all 24” to peek ahead.';
      return;
    }

    // Active December 1–24
    const today = info.todayDay;
    const openedToday = Boolean(state.opened[today] || state.answers[today]?.text?.trim());
    if (!openedToday) {
      el.statusLine.textContent = `Envelope ${today} is open today. Can you find it?`;
    } else if (today < 24) {
      el.statusLine.textContent = `Next envelope opens in ${formatCountdown(msUntilTomorrow())}`;
    } else {
      el.statusLine.textContent = 'You opened the final envelope. Merry Christmas Eve.';
    }
  }

  function paintSoundButton() {
    el.soundBtn.setAttribute('aria-pressed', String(state.soundOn));
    el.soundBtn.title = state.soundOn ? 'Sound on' : 'Sound muted';
    el.soundIconOn.hidden = !state.soundOn;
    el.soundIconOff.hidden = state.soundOn;
  }

  /* ---------- Envelope Opening & Torn Card Modal ---------- */
  function handleEnvelopeClick(day, btn) {
    if (!isDayUnlocked(day)) {
      Sound.lockedTap();
      btn.classList.remove('wiggle');
      void btn.offsetWidth;
      btn.classList.add('wiggle');
      showToast(`Envelope ${day} opens on December ${day} — or tap “Unlock all 24” to peek ahead.`);
      return;
    }

    Sound.envelopeOpen();
    state.opened[day] = true;
    saveJson(STORAGE_KEYS.opened, state.opened);

    el.desk.classList.add('is-opening');
    btn.classList.add('is-chosen');

    setTimeout(() => {
      openCardForDay(day);
      el.desk.classList.remove('is-opening');
      btn.classList.remove('is-chosen');
      renderStatus();
    }, 210);
  }

  function renderAnimatedWords(question) {
    el.questionText.innerHTML = '';
    const words = question.split(' ');
    words.forEach((word, idx) => {
      const span = document.createElement('span');
      span.className = 'word';
      span.textContent = word;
      span.style.animationDelay = `${70 + idx * 24}ms`;
      el.questionText.appendChild(span);
      if (idx < words.length - 1) {
        el.questionText.appendChild(document.createTextNode(' '));
      }
    });
  }

  function openCardForDay(day) {
    stopTimer(true);
    stopDictation();

    state.activeDay = day;
    state.dirty = false;
    const item = PROMPTS[day - 1];
    const saved = state.answers[day];

    el.dayLabel.textContent = `DAY ${day} · DECEMBER ${day}`;
    renderAnimatedWords(item.q);
    el.directionText.textContent = item.d;
    el.directionText.style.animationDelay = `${180 + item.q.split(' ').length * 22}ms`;

    const existingText = saved?.text || '';
    el.answerInput.value = existingText;
    updateWordCount();
    el.writeStatus.textContent = '';

    const hasSaved = Boolean(existingText.trim());
    el.savedIndicator.hidden = !hasSaved;

    if (hasSaved) {
      el.cardActions.hidden = true;
      el.writeArea.hidden = false;
    } else {
      el.cardActions.hidden = false;
      el.writeArea.hidden = true;
    }

    updateDayNavButtons();
    el.cardOverlay.hidden = false;
    document.body.style.overflow = 'hidden';

    setTimeout(() => {
      if (hasSaved) {
        el.answerInput.focus();
      } else {
        el.writeBtn.focus();
      }
    }, 80);
  }

  function updateDayNavButtons() {
    const unlocked = getUnlockedDays();
    const idx = unlocked.indexOf(state.activeDay);
    el.prevDayBtn.disabled = idx <= 0;
    el.nextDayBtn.disabled = idx === -1 || idx >= unlocked.length - 1;
  }

  function navigateCardDay(delta) {
    if (state.dirty) {
      saveCurrentAnswer(true);
    }
    const unlocked = getUnlockedDays();
    const idx = unlocked.indexOf(state.activeDay);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < unlocked.length) {
      Sound.envelopeOpen();
      openCardForDay(unlocked[nextIdx]);
    }
  }

  function updateWordCount() {
    const n = countWords(el.answerInput.value);
    el.wordCount.textContent = `${n} ${n === 1 ? 'word' : 'words'}`;
  }

  function saveCurrentAnswer(silent = false) {
    if (!state.activeDay) return;
    const text = el.answerInput.value.trim();

    if (!text) {
      delete state.answers[state.activeDay];
      saveJson(STORAGE_KEYS.answers, state.answers);
      state.dirty = false;
      el.savedIndicator.hidden = true;
      if (!silent) el.writeStatus.textContent = 'Entry cleared.';
      renderDesk();
      renderStatus();
      return;
    }

    state.answers[state.activeDay] = {
      text: el.answerInput.value,
      updatedAt: new Date().toISOString()
    };
    const ok = saveJson(STORAGE_KEYS.answers, state.answers);
    state.dirty = false;
    el.savedIndicator.hidden = false;

    if (!silent) {
      Sound.save();
      el.writeStatus.textContent = ok
        ? 'Saved privately on this device.'
        : 'Could not access browser storage — please use Save PDF to keep a copy.';
    }
    renderDesk();
    renderStatus();
  }

  function requestCloseCard() {
    if (state.dirty && el.answerInput.value.trim()) {
      el.confirmOverlay.hidden = false;
      return;
    }
    closeCard();
  }

  function closeCard() {
    stopTimer(true);
    stopDictation();
    el.confirmOverlay.hidden = true;
    el.cardOverlay.hidden = true;
    state.activeDay = null;
    state.dirty = false;
    state.isWide = false;
    el.tornCardWrap.classList.remove('wide');
    document.body.style.overflow = '';
  }

  /* ---------- Cozy 5-Minute Reflection Timer ---------- */
  function paintTimer() {
    const mins = Math.floor(state.timerSeconds / 60);
    const secs = state.timerSeconds % 60;
    el.timerLabel.textContent = `${mins}:${String(secs).padStart(2, '0')}`;
  }

  function toggleTimer() {
    if (state.timerInterval) {
      stopTimer(false);
      return;
    }
    if (state.timerSeconds <= 0) state.timerSeconds = 300;
    el.timerBtn.classList.add('running');
    paintTimer();
    state.timerInterval = setInterval(() => {
      state.timerSeconds -= 1;
      paintTimer();
      if (state.timerSeconds <= 0) {
        stopTimer(false);
        Sound.timerDone();
        showToast('5 minutes complete — take a breath and keep writing if you wish.');
      }
    }, 1000);
  }

  function stopTimer(reset = false) {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    el.timerBtn.classList.remove('running');
    if (reset) {
      state.timerSeconds = 300;
      paintTimer();
    }
  }

  /* ---------- Voice Dictation (Web Speech API) ---------- */
  function initDictation() {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) return;

    el.dictateBtn.hidden = false;
    const rec = new SpeechRec();
    rec.continuous = true;
    rec.interimResults = false;
    rec.lang = navigator.language || 'en-US';

    rec.onresult = (event) => {
      let transcript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        if (event.results[i].isFinal) {
          transcript += event.results[i][0].transcript;
        }
      }
      if (transcript.trim()) {
        const cur = el.answerInput.value;
        const spacer = cur && !cur.endsWith(' ') && !cur.endsWith('\n') ? ' ' : '';
        el.answerInput.value = cur + spacer + transcript.trim();
        state.dirty = true;
        updateWordCount();
      }
    };

    rec.onerror = () => {
      stopDictation();
      showToast('Voice dictation could not access your microphone.');
    };

    rec.onend = () => {
      state.isRecording = false;
      el.dictateBtn.classList.remove('recording');
    };

    state.recognition = rec;
    el.dictateBtn.addEventListener('click', () => {
      if (state.isRecording) {
        stopDictation();
      } else {
        try {
          state.recognition.start();
          state.isRecording = true;
          el.dictateBtn.classList.add('recording');
          el.writeStatus.textContent = 'Listening... tap the mic again to pause.';
        } catch {
          stopDictation();
        }
      }
    });
  }

  function stopDictation() {
    if (state.recognition && state.isRecording) {
      try {
        state.recognition.stop();
      } catch {
        // ignore
      }
    }
    state.isRecording = false;
    el.dictateBtn.classList.remove('recording');
  }

  /* ---------- My Journal Entries Panel ---------- */
  function openEntriesModal() {
    renderEntriesPanel();
    el.entriesOverlay.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeEntriesModal() {
    el.entriesOverlay.hidden = true;
    document.body.style.overflow = '';
  }

  function renderEntriesPanel() {
    const savedDays = Object.keys(state.answers)
      .map(Number)
      .filter((d) => state.answers[d]?.text?.trim())
      .sort((a, b) => a - b);

    el.entriesGrid.innerHTML = '';
    const hasEntries = savedDays.length > 0;
    el.entriesEmpty.hidden = hasEntries;
    el.exportAllPdfBtn.hidden = !hasEntries;
    el.backupJsonBtn.hidden = !hasEntries;
    el.entriesSub.textContent = hasEntries
      ? `${savedDays.length} ${savedDays.length === 1 ? 'reflection' : 'reflections'} saved privately on this device`
      : 'Saved privately on this device';

    savedDays.forEach((day) => {
      const prompt = PROMPTS[day - 1];
      const entry = state.answers[day];

      const li = document.createElement('li');
      li.className = 'entry-tile';
      li.innerHTML = `
        <div>
          <div class="entry-tile-day">Day ${day} · December ${day}</div>
          <p class="entry-tile-q"></p>
          <p class="entry-tile-excerpt"></p>
        </div>
        <div class="entry-tile-foot">
          <span class="entry-tile-date">${formatNiceDate(entry.updatedAt)}</span>
          <div class="entry-tile-actions">
            <button type="button" class="tile-link open-btn">Open</button>
            <button type="button" class="tile-link pdf-btn">PDF</button>
            <button type="button" class="tile-link danger del-btn">Delete</button>
          </div>
        </div>
      `;

      li.querySelector('.entry-tile-q').textContent = prompt.q;
      li.querySelector('.entry-tile-excerpt').textContent = entry.text.trim();

      li.querySelector('.open-btn').addEventListener('click', () => {
        closeEntriesModal();
        openCardForDay(day);
      });

      li.querySelector('.pdf-btn').addEventListener('click', () => {
        exportEntriesToPdf([day], `Advent-Day-${day}-Journal.pdf`);
      });

      li.querySelector('.del-btn').addEventListener('click', () => {
        delete state.answers[day];
        saveJson(STORAGE_KEYS.answers, state.answers);
        renderDesk();
        renderStatus();
        renderEntriesPanel();
        showToast(`Removed entry for Day ${day}.`);
      });

      el.entriesGrid.appendChild(li);
    });
  }

  /* ---------- JSON Backup & Restore ---------- */
  function downloadBlob(filename, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 500);
  }

  function backupEntriesJson() {
    const payload = {
      app: 'The Journaling Advent Calendar',
      exportedAt: new Date().toISOString(),
      answers: state.answers
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    downloadBlob('Journaling-Advent-Calendar-Backup.json', blob);
    showToast('Backup file downloaded.');
  }

  function restoreEntriesJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        const incoming = parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : parsed;
        let restored = 0;
        for (let d = 1; d <= 24; d++) {
          const item = incoming[d] || incoming[String(d)];
          if (item && typeof item.text === 'string' && item.text.trim()) {
            state.answers[d] = {
              text: item.text,
              updatedAt: item.updatedAt || new Date().toISOString()
            };
            restored++;
          }
        }
        saveJson(STORAGE_KEYS.answers, state.answers);
        renderDesk();
        renderStatus();
        renderEntriesPanel();
        showToast(`Restored ${restored} ${restored === 1 ? 'reflection' : 'reflections'}.`);
      } catch {
        showToast('That file does not look like a valid journal backup.');
      }
    };
    reader.readAsText(file);
  }

  /* ---------- Pure-JS Festive Stationery PDF Generator (Zero External Libraries) ---------- */
  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').replace(/\r\n/g, '\n').split('\n');
    const lines = [];
    for (const para of paragraphs) {
      if (!para.trim()) {
        lines.push('');
        continue;
      }
      const words = para.split(/\s+/);
      let current = '';
      for (const word of words) {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width <= maxWidth) {
          current = test;
        } else {
          if (current) lines.push(current);
          // Handle ultra-long unspaced tokens
          if (ctx.measureText(word).width > maxWidth) {
            let chunk = '';
            for (const ch of word) {
              if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
                lines.push(chunk);
                chunk = ch;
              } else {
                chunk += ch;
              }
            }
            current = chunk;
          } else {
            current = word;
          }
        }
      }
      if (current) lines.push(current);
    }
    return lines;
  }

  function drawStationeryFrame(ctx, W, H, pageNum) {
    // Warm cream stationery background
    ctx.fillStyle = '#FBF5EC';
    ctx.fillRect(0, 0, W, H);

    // Crisp inner white letter sheet
    const pad = 54;
    ctx.fillStyle = '#FFFDF9';
    ctx.fillRect(pad, pad, W - pad * 2, H - pad * 2);

    // Delicate double border in Blush Pink & Evergreen
    ctx.strokeStyle = '#EBBAC6';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(pad + 14, pad + 14, W - (pad + 14) * 2, H - (pad + 14) * 2);

    ctx.strokeStyle = 'rgba(33, 90, 61, 0.35)';
    ctx.lineWidth = 1;
    ctx.strokeRect(pad + 22, pad + 22, W - (pad + 22) * 2, H - (pad + 22) * 2);

    // Corner holly/berry dots (Red, Green, Pink)
    const corners = [
      [pad + 22, pad + 22],
      [W - pad - 22, pad + 22],
      [pad + 22, H - pad - 22],
      [W - pad - 22, H - pad - 22]
    ];
    corners.forEach(([cx, cy]) => {
      ctx.fillStyle = '#A31B26';
      ctx.beginPath();
      ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top brand header
    ctx.fillStyle = '#215A3D';
    ctx.font = '600 18px Inter, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦  THE JOURNALING ADVENT CALENDAR  ✦', W / 2, pad + 62);

    // Footer
    ctx.fillStyle = 'rgba(42, 31, 31, 0.45)';
    ctx.font = '400 16px Inter, -apple-system, sans-serif';
    ctx.fillText(`Page ${pageNum}`, W / 2, H - pad - 34);
    ctx.textAlign = 'left';
  }

  function renderDayToJpegPages(day, answerText, updatedAt, startingPageNum) {
    const W = 1190; // A4 @ 144 DPI
    const H = 1684;
    const marginX = 132;
    const maxW = W - marginX * 2;
    const bottomLimit = H - 150;
    const item = PROMPTS[day - 1];
    const pages = [];
    let pageNum = startingPageNum;

    function newCanvas() {
      const c = document.createElement('canvas');
      c.width = W;
      c.height = H;
      const g = c.getContext('2d');
      drawStationeryFrame(g, W, H, pageNum);
      return { c, g };
    }

    let { c, g } = newCanvas();
    let y = 188;

    // Day & Date row
    g.fillStyle = '#D65A79';
    g.font = '600 20px Inter, -apple-system, sans-serif';
    g.fillText(`DAY ${day}  ·  DECEMBER ${day}`, marginX, y);
    g.fillStyle = 'rgba(42, 31, 31, 0.48)';
    g.textAlign = 'right';
    g.font = '400 19px Inter, -apple-system, sans-serif';
    g.fillText(formatNiceDate(updatedAt), W - marginX, y);
    g.textAlign = 'left';
    y += 54;

    // Question (Italic Crimson Serif)
    g.fillStyle = '#A31B26';
    g.font = 'italic 700 38px Merriweather, Georgia, serif';
    const qLines = wrapLines(g, item.q, maxW);
    for (const line of qLines) {
      g.fillText(line, marginX, y);
      y += 50;
    }
    y += 10;

    // Reflection direction
    g.fillStyle = 'rgba(42, 31, 31, 0.68)';
    g.font = '400 22px Inter, -apple-system, sans-serif';
    const dLines = wrapLines(g, item.d, maxW);
    for (const line of dLines) {
      g.fillText(line, marginX, y);
      y += 33;
    }

    // Soft rose-pink divider
    y += 18;
    g.strokeStyle = '#EAB7C4';
    g.lineWidth = 2;
    g.beginPath();
    g.moveTo(marginX, y);
    g.lineTo(W - marginX, y);
    g.stroke();
    y += 46;

    // Journal Answer Body
    g.fillStyle = '#2A1F1F';
    g.font = '400 24px Inter, -apple-system, sans-serif';
    const bodyText = (answerText || '').trim() || '(No answer written yet — space left for pen & paper.)';
    const bodyLines = wrapLines(g, bodyText, maxW);
    const lineHeight = 38;

    for (const line of bodyLines) {
      if (y + lineHeight > bottomLimit) {
        pages.push(c.toDataURL('image/jpeg', 0.92));
        pageNum += 1;
        ({ c, g } = newCanvas());
        y = 185;
        g.fillStyle = '#2A1F1F';
        g.font = '400 24px Inter, -apple-system, sans-serif';
      }
      if (line) {
        g.fillText(line, marginX, y);
      }
      y += lineHeight;
    }

    pages.push(c.toDataURL('image/jpeg', 0.92));
    return { pages, nextPageNum: pageNum + 1 };
  }

  function dataUrlToUint8Array(dataUrl) {
    const base64 = dataUrl.split(',')[1];
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  function buildPdfBlobFromJpegs(jpegDataUrls) {
    const enc = new TextEncoder();
    const chunks = [];
    let byteOffset = 0;
    const offsets = [0]; // 1-indexed object offsets

    function pushStr(str) {
      const b = enc.encode(str);
      chunks.push(b);
      byteOffset += b.length;
    }

    function pushBytes(b) {
      chunks.push(b);
      byteOffset += b.length;
    }

    function beginObj(num) {
      offsets[num] = byteOffset;
      pushStr(`${num} 0 obj\n`);
    }

    pushStr('%PDF-1.4\n');
    pushBytes(new Uint8Array([0x25, 0xe2, 0xe3, 0xcf, 0xd3, 0x0a]));

    const pageCount = jpegDataUrls.length;
    // Object ID layout:
    // 1: Catalog
    // 2: Pages
    // For each page i (0..pageCount-1):
    //   imgId = 3 + i * 3
    //   contentId = 4 + i * 3
    //   pageId = 5 + i * 3
    const pageIds = [];
    for (let i = 0; i < pageCount; i++) {
      pageIds.push(5 + i * 3);
    }

    beginObj(1);
    pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

    beginObj(2);
    pushStr(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageCount} >>\nendobj\n`);

    const pageW = 595.28; // A4 points
    const pageH = 841.89;

    for (let i = 0; i < pageCount; i++) {
      const imgBytes = dataUrlToUint8Array(jpegDataUrls[i]);
      const imgId = 3 + i * 3;
      const contentId = 4 + i * 3;
      const pageId = 5 + i * 3;

      beginObj(imgId);
      pushStr(
        `<< /Type /XObject /Subtype /Image /Width 1190 /Height 1684 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
      );
      pushBytes(imgBytes);
      pushStr('\nendstream\nendobj\n');

      const contentStream = `q\n${pageW.toFixed(2)} 0 0 ${pageH.toFixed(2)} 0 0 cm\n/Im0 Do\nQ\n`;
      beginObj(contentId);
      pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

      beginObj(pageId);
      pushStr(
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] /Resources << /XObject << /Im0 ${imgId} 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
      );
    }

    const totalObjs = 2 + pageCount * 3;
    const xrefPos = byteOffset;
    pushStr(`xref\n0 ${totalObjs + 1}\n`);
    pushStr('0000000000 65535 f \n');
    for (let id = 1; id <= totalObjs; id++) {
      pushStr(`${String(offsets[id]).padStart(10, '0')} 00000 n \n`);
    }

    pushStr(`trailer\n<< /Size ${totalObjs + 1} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF\n`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  async function exportEntriesToPdf(days, filename, overrideAnswer = null) {
    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      const allPages = [];
      let nextPageNum = 1;

      for (const day of days) {
        const entry = state.answers[day];
        const text = overrideAnswer !== null && days.length === 1 ? overrideAnswer : entry?.text || '';
        const when = entry?.updatedAt || new Date().toISOString();
        const result = renderDayToJpegPages(day, text, when, nextPageNum);
        allPages.push(...result.pages);
        nextPageNum = result.nextPageNum;
      }

      const blob = buildPdfBlobFromJpegs(allPages);
      downloadBlob(filename, blob);
      Sound.save();
      showToast(`Saved ${filename}`);
    } catch (err) {
      console.error(err);
      showToast('Could not generate PDF in this browser.');
    }
  }

  /* ---------- Event Wiring ---------- */
  function wireEvents() {
    el.soundBtn.addEventListener('click', () => {
      state.soundOn = !state.soundOn;
      saveJson(STORAGE_KEYS.sound, state.soundOn);
      paintSoundButton();
      if (state.soundOn) Sound.save();
      showToast(state.soundOn ? 'Sound turned on.' : 'Sound muted.');
    });

    el.unlockToggleBtn.addEventListener('click', () => {
      state.unlockAll = !state.unlockAll;
      saveJson(STORAGE_KEYS.unlockAll, state.unlockAll);
      renderDesk();
      renderStatus();
      showToast(
        state.unlockAll
          ? 'All 24 envelopes unlocked — explore freely!'
          : 'Back to calendar schedule.'
      );
    });

    el.entriesBtn.addEventListener('click', openEntriesModal);
    el.entriesCloseBtn.addEventListener('click', closeEntriesModal);
    el.entriesOverlay.addEventListener('click', (e) => {
      if (e.target === el.entriesOverlay) closeEntriesModal();
    });

    el.exportAllPdfBtn.addEventListener('click', () => {
      const savedDays = Object.keys(state.answers)
        .map(Number)
        .filter((d) => state.answers[d]?.text?.trim())
        .sort((a, b) => a - b);
      if (savedDays.length) {
        exportEntriesToPdf(savedDays, 'My-Journaling-Advent-Calendar.pdf');
      }
    });

    el.backupJsonBtn.addEventListener('click', backupEntriesJson);
    el.restoreJsonBtn.addEventListener('click', () => el.restoreFileInput.click());
    el.restoreFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      restoreEntriesJson(file);
      e.target.value = '';
    });

    // Card modal controls
    el.cardCloseBtn.addEventListener('click', requestCloseCard);
    el.cardOverlay.addEventListener('click', (e) => {
      if (e.target === el.cardOverlay) requestCloseCard();
    });

    el.prevDayBtn.addEventListener('click', () => navigateCardDay(-1));
    el.nextDayBtn.addEventListener('click', () => navigateCardDay(1));

    el.writeBtn.addEventListener('click', () => {
      el.cardActions.hidden = true;
      el.writeArea.hidden = false;
      el.answerInput.focus();
    });

    el.answerInput.addEventListener('input', () => {
      state.dirty = true;
      el.writeStatus.textContent = '';
      updateWordCount();
    });

    el.expandBtn.addEventListener('click', () => {
      state.isWide = !state.isWide;
      el.tornCardWrap.classList.toggle('wide', state.isWide);
    });

    el.timerBtn.addEventListener('click', toggleTimer);

    el.saveAnswerBtn.addEventListener('click', () => saveCurrentAnswer(false));

    el.savePdfBtn.addEventListener('click', () => {
      if (!state.activeDay) return;
      if (el.answerInput.value.trim()) {
        saveCurrentAnswer(true);
      }
      exportEntriesToPdf(
        [state.activeDay],
        `Advent-Day-${state.activeDay}-Journal.pdf`,
        el.answerInput.value
      );
    });

    // Unsaved changes modal
    el.confirmSaveBtn.addEventListener('click', () => {
      saveCurrentAnswer(true);
      closeCard();
      showToast('Your reflection was saved.');
    });
    el.confirmKeepBtn.addEventListener('click', () => {
      el.confirmOverlay.hidden = true;
      el.answerInput.focus();
    });
    el.confirmDiscardBtn.addEventListener('click', () => {
      state.dirty = false;
      closeCard();
    });

    // Interactive Christmas Tree Star Easter Egg
    const triggerStarWish = () => {
      const rect = el.treeStarBtn.getBoundingClientRect();
      Snow.burstAt(rect.left + rect.width / 2, rect.top + rect.height / 2);
      Sound.starWish();
      showToast('✦ Make a quiet wish for the year ahead ✦');
    };
    el.treeStarBtn.addEventListener('click', triggerStarWish);
    el.treeStarBtn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        triggerStarWish();
      }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!el.confirmOverlay.hidden) {
          el.confirmOverlay.hidden = true;
        } else if (!el.cardOverlay.hidden) {
          requestCloseCard();
        } else if (!el.entriesOverlay.hidden) {
          closeEntriesModal();
        }
      }
    });

    // Reflow envelopes cleanly on window resize
    let resizeTimer = null;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderDesk, 120);
    });
  }

  /* ---------- Boot ---------- */
  function init() {
    renderFairyLights();
    paintSoundButton();
    paintTimer();
    initDictation();
    renderDesk();
    renderStatus();
    wireEvents();
    Snow.start();

    state.countdownInterval = setInterval(renderStatus, 30000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
