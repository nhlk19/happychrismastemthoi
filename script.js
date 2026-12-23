(function () {
  "use strict";

  const CONFIG = window.NOEL_CONFIG || {};
  const $ = (id) => document.getElementById(id);

  function setText(id, value) {
    const el = $(id);
    if (el && typeof value === "string") {
      el.textContent = value;
    }
  }

  function extractYouTubeId(url) {
    if (!url) return "";
    const match = url.match(
      /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
    );
    return match ? match[1] : "";
  }

  let sharedAudioCtx = null;

  function getAudioCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!sharedAudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
    if (sharedAudioCtx.state === "suspended") {
      sharedAudioCtx.resume().catch(() => {});
    }
    return sharedAudioCtx;
  }

  // Âm thanh "Tudum" điện ảnh trầm ấm & vang (Web Audio API đã mở khóa)
  function playTudumChime() {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.85, now);
      master.connect(ctx.destination);

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.exponentialRampToValueAtTime(280, now + 1.8);
      filter.connect(master);

      function hitTone(freq, type, startOffset, attack, duration, peakGain) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + startOffset);
        g.gain.setValueAtTime(0.0001, now + startOffset);
        g.gain.linearRampToValueAtTime(peakGain, now + startOffset + attack);
        g.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
        osc.connect(g);
        g.connect(filter);
        osc.start(now + startOffset);
        osc.stop(now + startOffset + duration + 0.05);
      }

      // Nhịp 1: "Tu-" (trầm mạnh)
      hitTone(73.42, "triangle", 0.0, 0.015, 0.24, 0.52);
      hitTone(146.83, "sawtooth", 0.0, 0.015, 0.2, 0.24);

      // Nhịp 2: "-dum" (hợp âm vang ngân dài như rạp phim)
      hitTone(73.42, "triangle", 0.2, 0.02, 1.55, 0.65);
      hitTone(110.0, "sawtooth", 0.2, 0.03, 1.45, 0.24);
      hitTone(146.83, "sawtooth", 0.2, 0.03, 1.45, 0.26);
      hitTone(220.0, "triangle", 0.21, 0.04, 1.3, 0.18);
      hitTone(293.66, "sine", 0.22, 0.05, 1.25, 0.14);
    } catch (e) {}
  }

  // Tiếng chuông Noel trong trẻo khi thắp sáng từng chiếc tất
  function playStockingBellChime(index, allLitNow) {
    try {
      const ctx = getAudioCtx();
      if (!ctx) return;
      const now = ctx.currentTime;
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
      const baseFreq = notes[index % notes.length];

      function ring(freq, offset, dur, gainPeak) {
        const osc = ctx.createOscillator();
        const harmonic = ctx.createOscillator();
        const g = ctx.createGain();
        const hg = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + offset);
        harmonic.type = "triangle";
        harmonic.frequency.setValueAtTime(freq * 2, now + offset);

        g.gain.setValueAtTime(0.0001, now + offset);
        g.gain.linearRampToValueAtTime(gainPeak, now + offset + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

        hg.gain.setValueAtTime(0.0001, now + offset);
        hg.gain.linearRampToValueAtTime(gainPeak * 0.25, now + offset + 0.01);
        hg.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur * 0.55);

        osc.connect(g);
        harmonic.connect(hg);
        g.connect(ctx.destination);
        hg.connect(ctx.destination);

        osc.start(now + offset);
        harmonic.start(now + offset);
        osc.stop(now + offset + dur + 0.04);
        harmonic.stop(now + offset + dur * 0.6);
      }

      ring(baseFreq, 0, 0.72, 0.22);
      ring(baseFreq * 1.5, 0.06, 0.62, 0.11);

      if (allLitNow) {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
          ring(f, 0.18 + idx * 0.09, 0.95, 0.14);
        });
      }
    } catch (e) {}
  }

  function getOrnamentSvg(id) {
    const map = {
      "acc-bauble-red": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <rect x="17" y="4" width="6" height="5" rx="1.5" fill="#D4AF6A"/>
          <circle cx="20" cy="23" r="13" fill="#9E2233" stroke="#F2D594" stroke-width="1.2"/>
          <ellipse cx="15.5" cy="18" rx="3.2" ry="5" transform="rotate(-25 15.5 18)" fill="rgba(255,255,255,0.28)"/>
        </svg>`,
      "acc-bauble-gold": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <rect x="17" y="4" width="6" height="5" rx="1.5" fill="#A82034"/>
          <circle cx="20" cy="23" r="13" fill="#D4AF6A" stroke="#FFF4D6" stroke-width="1.2"/>
          <ellipse cx="15.5" cy="18" rx="3.2" ry="5" transform="rotate(-25 15.5 18)" fill="rgba(255,255,255,0.42)"/>
        </svg>`,
      "acc-bow": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 20 C12 10, 4 12, 6 20 C8 27, 15 24, 20 20 Z" fill="#A82034" stroke="#F2D594" stroke-width="1"/>
          <path d="M20 20 C28 10, 36 12, 34 20 C32 27, 25 24, 20 20 Z" fill="#A82034" stroke="#F2D594" stroke-width="1"/>
          <path d="M18 22 L12 34 L16 32 Z M22 22 L28 34 L24 32 Z" fill="#8F1D2C"/>
          <circle cx="20" cy="20" r="3.5" fill="#D4AF6A"/>
        </svg>`,
      "acc-bell": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 7 C13 7, 11 14, 10 22 L7 28 H33 L30 22 C29 14, 27 7, 20 7 Z" fill="#D4AF6A" stroke="#FFF2C8" stroke-width="1.1"/>
          <circle cx="20" cy="31" r="3.2" fill="#A82034"/>
        </svg>`,
      "acc-candy": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M24 34 L24 14 C24 8, 14 8, 14 14" fill="none" stroke="#FFF7EE" stroke-width="5.5" stroke-linecap="round"/>
          <path d="M24 34 L24 14 C24 8, 14 8, 14 14" fill="none" stroke="#B32436" stroke-width="5.5" stroke-dasharray="4 5" stroke-linecap="round"/>
        </svg>`,
      "acc-light-warm": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <rect x="17" y="5" width="6" height="6" rx="1.5" fill="#7D5D3B"/>
          <circle cx="20" cy="21" r="14" fill="rgba(255, 224, 128, 0.28)"/>
          <path d="M20 11 C15 11, 13 15, 13 20 C13 25, 16 29, 20 29 C24 29, 27 25, 27 20 C27 15, 25 11, 20 11 Z" fill="#FFE68C" stroke="#FFF9E0" stroke-width="1.2"/>
          <circle cx="20" cy="20" r="3.5" fill="#FFFDF4"/>
        </svg>`,
      "acc-light-multi": `
        <svg viewBox="0 0 92 36" aria-hidden="true">
          <path d="M4 10 Q46 28 88 10" fill="none" stroke="#6E8B74" stroke-width="2"/>
          <circle cx="14" cy="14" r="4.2" fill="#FF5D73"/>
          <circle cx="30" cy="18" r="4.2" fill="#FFD166"/>
          <circle cx="46" cy="20" r="4.5" fill="#6FE3B0"/>
          <circle cx="62" cy="18" r="4.2" fill="#FFB3C6"/>
          <circle cx="78" cy="14" r="4.2" fill="#FFE082"/>
        </svg>`,
      "acc-light-garland": `
        <svg viewBox="0 0 136 44" aria-hidden="true">
          <path d="M4 10 Q68 38 132 10" fill="none" stroke="#D9B45A" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="16" cy="17" r="3.4" fill="#FFF6C9"/>
          <circle cx="34" cy="22" r="3.8" fill="#FFE082"/>
          <circle cx="52" cy="25" r="4" fill="#FFF9DC"/>
          <circle cx="68" cy="26" r="4.2" fill="#FFE082"/>
          <circle cx="84" cy="25" r="4" fill="#FFF9DC"/>
          <circle cx="102" cy="22" r="3.8" fill="#FFE082"/>
          <circle cx="120" cy="17" r="3.4" fill="#FFF6C9"/>
        </svg>`,
      "acc-snowflake": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g stroke="#FFF8EB" stroke-width="2" stroke-linecap="round">
            <line x1="20" y1="5" x2="20" y2="35"/>
            <line x1="7" y1="12.5" x2="33" y2="27.5"/>
            <line x1="33" y1="12.5" x2="7" y2="27.5"/>
          </g>
          <circle cx="20" cy="20" r="3.2" fill="#D4AF6A"/>
        </svg>`,
      "acc-star": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 5 L24 15 L35 16 L26.5 23 L29 34 L20 28 L11 34 L13.5 23 L5 16 L16 15 Z" fill="#E6BE6A" stroke="#FFF7E2" stroke-width="1.2" stroke-linejoin="round"/>
        </svg>`,
      "acc-heart": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M20 33 C11 26, 6 20, 6 14 C6 9.5, 9.8 6.5, 14 6.5 C17 6.5, 19 8.2, 20 10.5 C21 8.2, 23 6.5, 26 6.5 C30.2 6.5, 34 9.5, 34 14 C34 20, 29 26, 20 33 Z" fill="#B32436" stroke="#F2D594" stroke-width="1.2"/>
        </svg>`,
      "acc-pinecone": `
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <ellipse cx="20" cy="22" rx="9" ry="12" fill="#6F4329" stroke="#D9B796" stroke-width="1"/>
          <path d="M13 17 Q20 21 27 17 M12 22 Q20 26 28 22 M14 27 Q20 31 26 27" fill="none" stroke="#E8C9A7" stroke-width="1.4" stroke-linecap="round"/>
        </svg>`,
    };
    return map[id] || map["acc-star"];
  }

  // =========================================================================
  // 1. CANVAS TUYẾT & PHÁO TIM/SAO
  // =========================================================================
  function createSnowSprites() {
    function makeSprite(radius, softEdge) {
      const size = Math.ceil(radius * 2 + 2);
      const off = document.createElement("canvas");
      off.width = size;
      off.height = size;
      const octx = off.getContext("2d");
      const cx = size / 2;
      const grad = octx.createRadialGradient(cx, cx, softEdge ? 0 : radius * 0.2, cx, cx, radius);
      grad.addColorStop(0, "rgba(255, 252, 246, 1)");
      grad.addColorStop(softEdge ? 0.42 : 0.62, "rgba(255, 248, 238, 0.72)");
      grad.addColorStop(1, "rgba(255, 245, 235, 0)");
      octx.fillStyle = grad;
      octx.beginPath();
      octx.arc(cx, cx, radius, 0, Math.PI * 2);
      octx.fill();
      return off;
    }
    return {
      crisp: makeSprite(6, false),
      soft: makeSprite(12, true),
      bokeh: makeSprite(22, true),
    };
  }

  function initSnowCanvas(sprites) {
    const canvas = $("snow-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const flakeCount = width < 640 ? 32 : 52;
    const flakes = Array.from({ length: flakeCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 4 + Math.random() * 6,
      vy: 0.65 + Math.random() * 1.15,
      vx: (Math.random() - 0.5) * 0.42,
      alpha: 0.34 + Math.random() * 0.46,
      phase: Math.random() * Math.PI * 2,
      sprite: Math.random() < 0.35 ? sprites.soft : sprites.crisp,
    }));

    let resizeTimer = null;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
      }, 180);
    });

    const retroCinema = $("nf-retro-cinema");
    let lastTick = 0;

    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden || (retroCinema && !retroCinema.hidden)) return;
      if (now - lastTick < 33) return;
      lastTick = now;

      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        f.phase += 0.03;
        f.y += f.vy;
        f.x += f.vx + Math.sin(f.phase) * 0.34;
        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.globalAlpha = f.alpha;
        ctx.drawImage(f.sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }
      ctx.globalAlpha = 1;
    }

    requestAnimationFrame(tick);
  }

  function initBillboardSnowCanvas(sprites) {
    const canvas = $("billboard-snow-canvas");
    if (!canvas) return;
    const container = canvas.parentElement;
    const viewEm = $("view-em");
    const retroCinema = $("nf-retro-cinema");
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let upperFlakes = [];
    let bokehFlakes = [];
    let frostStars = [];

    function seedParticles() {
      if (!width || !height) return;
      const mobile = width < 640;
      const flakeCount = mobile ? 76 : 128;
      const bokehCount = mobile ? 26 : 46;
      const starCount = mobile ? 14 : 26;

      // Dồn mật độ tuyết dày ở nửa trên billboard để lấp khoảng trống ấm áp
      upperFlakes = Array.from({ length: flakeCount }, (_, idx) => {
        const denseTop = idx < flakeCount * 0.72;
        const maxYRatio = denseTop ? 0.64 : 0.94;
        return {
          x: Math.random() * width,
          y: Math.random() * height * maxYRatio,
          size: denseTop ? 4.5 + Math.random() * 7.5 : 3.5 + Math.random() * 5.5,
          vy: 0.45 + Math.random() * 1.05,
          vx: (Math.random() - 0.5) * 0.48,
          alpha: denseTop ? 0.45 + Math.random() * 0.48 : 0.28 + Math.random() * 0.4,
          phase: Math.random() * Math.PI * 2,
          freq: 0.02 + Math.random() * 0.025,
          maxYRatio,
          sprite: Math.random() < 0.4 ? sprites.soft : sprites.crisp,
        };
      });

      bokehFlakes = Array.from({ length: bokehCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.54,
        size: (mobile ? 12 : 16) + Math.random() * (mobile ? 18 : 26),
        vy: 0.2 + Math.random() * 0.42,
        vx: (Math.random() - 0.5) * 0.25,
        alpha: 0.14 + Math.random() * 0.24,
        phase: Math.random() * Math.PI * 2,
      }));

      frostStars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.46,
        r: 1.5 + Math.random() * 2.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.03 + Math.random() * 0.04,
      }));
    }

    function syncSize() {
      const nextW = container ? container.clientWidth : canvas.clientWidth;
      const nextH = container ? container.clientHeight : canvas.clientHeight;
      if (!nextW || !nextH) return false;
      if (nextW !== width || nextH !== height) {
        width = canvas.width = nextW;
        height = canvas.height = nextH;
        seedParticles();
      }
      return true;
    }

    function drawFrame(advance) {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      for (const b of bokehFlakes) {
        if (advance) {
          b.phase += 0.015;
          b.y += b.vy;
          b.x += b.vx + Math.sin(b.phase) * 0.22;
          if (b.y > height * 0.58) {
            b.y = -b.size * 0.4;
            b.x = Math.random() * width;
          }
          if (b.x > width + b.size) b.x = -b.size;
          if (b.x < -b.size) b.x = width + b.size;
        }
        const fade = Math.max(0, 1 - Math.max(0, b.y / (height * 0.56) - 0.55) / 0.45);
        ctx.globalAlpha = b.alpha * fade;
        ctx.drawImage(sprites.bokeh, b.x - b.size * 0.5, b.y - b.size * 0.5, b.size, b.size);
      }

      for (const f of upperFlakes) {
        if (advance) {
          f.phase += f.freq;
          f.y += f.vy;
          f.x += f.vx + Math.sin(f.phase) * 0.42;
          if (f.y > height * f.maxYRatio) {
            f.y = -10 - Math.random() * (height * 0.08);
            f.x = Math.random() * width;
          }
          if (f.x > width + 10) f.x = -10;
          if (f.x < -10) f.x = width + 10;
        }
        const normY = f.y / (height * f.maxYRatio);
        const fade = normY > 0.68 ? Math.max(0, 1 - (normY - 0.68) / 0.32) : 1;
        ctx.globalAlpha = f.alpha * fade;
        ctx.drawImage(f.sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
      }

      ctx.strokeStyle = "rgba(255, 252, 246, 0.9)";
      ctx.lineWidth = 1;
      for (const s of frostStars) {
        if (advance) s.phase += s.speed;
        const twinkle = 0.28 + 0.58 * (0.5 + 0.5 * Math.sin(s.phase));
        ctx.globalAlpha = twinkle;
        ctx.beginPath();
        ctx.moveTo(s.x - s.r, s.y);
        ctx.lineTo(s.x + s.r, s.y);
        ctx.moveTo(s.x, s.y - s.r);
        ctx.lineTo(s.x, s.y + s.r);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    syncSize();
    if (typeof ResizeObserver !== "undefined" && container) {
      const ro = new ResizeObserver(() => {
        if (syncSize() && reduced) drawFrame(false);
      });
      ro.observe(container);
    }

    if (reduced) {
      drawFrame(false);
      return;
    }

    let lastTick = 0;
    function tick(now) {
      requestAnimationFrame(tick);
      if (document.hidden || (retroCinema && !retroCinema.hidden) || (viewEm && viewEm.hidden)) return;
      if (!syncSize()) return;
      if (now - lastTick < 33) return;
      lastTick = now;
      drawFrame(true);
    }

    requestAnimationFrame(tick);
  }

  function createSparkleSystem() {
    const canvas = $("sparkle-canvas");
    if (!canvas) return { burst: () => {} };
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const particles = [];
    let animating = false;

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function render() {
      ctx.clearRect(0, 0, width, height);
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.alpha -= p.decay;
        p.rot += p.vRot;
        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.font = `${p.size}px "Cormorant Garamond", serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(p.glyph, 0, 0);
        ctx.restore();
      }
      if (particles.length > 0) requestAnimationFrame(render);
      else animating = false;
    }

    function burst(x, y, count = 14, glyphs = ["✦", "♥"]) {
      if (reduced) return;
      const palette = ["#E4BD6D", "#E50914", "#FBF4EA", "#FF8FA3"];
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 2.0 + Math.random() * 3.8;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.4,
          gravity: 0.1,
          decay: 0.019 + Math.random() * 0.012,
          size: 12 + Math.random() * 9,
          rot: Math.random() * Math.PI,
          vRot: (Math.random() - 0.5) * 0.1,
          glyph: glyphs[i % glyphs.length],
          color: palette[i % palette.length],
          alpha: 1,
        });
      }
      if (!animating) {
        animating = true;
        requestAnimationFrame(render);
      }
    }

    return { burst };
  }

  // =========================================================================
  // 2. ẢNH BAY ẨN/HIỆN XUNG QUANH MÀN RỘNG (DÀNH CHO KHÔNG GIAN EM)
  // =========================================================================
  function initAmbientOrbit(lightbox) {
    const host = $("ambient-orbit");
    const cards = CONFIG.ambientNoelCards || [];
    if (!host || cards.length === 0) return;

    const zones = [
      { top: "14%", left: "1%", rot: "-8deg" },
      { top: "42%", left: "0.8%", rot: "6deg" },
      { top: "70%", left: "1.2%", rot: "-6deg" },
      { top: "14%", right: "1%", rot: "8deg" },
      { top: "42%", right: "0.8%", rot: "-7deg" },
      { top: "68%", right: "1.4%", rot: "7deg" },
    ];

    host.innerHTML = "";
    const slotCount = 2;
    const activeIndices = new Set();

    for (let s = 0; s < slotCount; s++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ambient-float-item";
      const img = document.createElement("img");
      img.alt = "Khoảnh khắc mùa đông";
      img.decoding = "async";
      btn.appendChild(img);
      host.appendChild(btn);

      let cardIdx = s % cards.length;
      let zoneIdx = s % zones.length;
      let currentCard = cards[cardIdx];

      btn.addEventListener("click", () => {
        if (currentCard) {
          lightbox.open({
            type: "image",
            src: currentCard.src,
            title: "Thư viện mùa đông",
            caption: currentCard.caption,
          });
        }
      });

      function pickUnused(prevIdx) {
        for (let step = 1; step <= cards.length; step++) {
          const c = (prevIdx + slotCount + step) % cards.length;
          if (!activeIndices.has(c)) return c;
        }
        return (prevIdx + slotCount) % cards.length;
      }

      function show() {
        activeIndices.add(cardIdx);
        currentCard = cards[cardIdx];
        const z = zones[zoneIdx % zones.length];
        img.src = currentCard.src;
        btn.style.top = z.top;
        btn.style.left = z.left || "auto";
        btn.style.right = z.right || "auto";
        btn.style.transform = `rotate(${z.rot})`;
        btn.setAttribute("aria-label", currentCard.caption);
        requestAnimationFrame(() => btn.classList.add("is-shown"));
      }

      setTimeout(() => {
        show();
        setInterval(() => {
          btn.classList.remove("is-shown");
          setTimeout(() => {
            activeIndices.delete(cardIdx);
            cardIdx = pickUnused(cardIdx);
            zoneIdx = (zoneIdx + 2) % zones.length;
            show();
          }, 900);
        }, 5000 + s * 950);
      }, 450 + s * 800);
    }
  }

  // =========================================================================
  // 3. TRÌNH PHÁT NHẠC YOUTUBE MINI-TV + HỘP NHẠC FALLBACK
  // =========================================================================
  function createMusicBoxFallback() {
    let ctx = null;
    let timer = null;
    let step = 0;
    const melody = [
      392, 523.25, 523.25, 587.33, 523.25, 493.88, 440, 440,
      440, 587.33, 587.33, 659.25, 587.33, 523.25, 493.88, 392,
      392, 659.25, 659.25, 698.46, 659.25, 587.33, 523.25, 440,
      392, 392, 440, 587.33, 493.88, 523.25, 0, 0,
    ];

    function playNote(freq) {
      if (!freq || !ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.08, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.44);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.46);
    }

    function start() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return false;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      if (timer) return true;
      timer = setInterval(() => {
        playNote(melody[step % melody.length]);
        step += 1;
      }, 360);
      return true;
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    return { start, stop };
  }

  function createMusicController() {
    const widget = $("music-widget");
    const tvScreen = $("music-tv-screen");
    const playBtn = $("music-play-btn");
    const collapseBtn = $("music-collapse-btn");
    const statusText = $("music-status-text");
    const helpTip = $("music-help-tip");
    const fileWarning = $("music-file-warning");
    const localAudio = $("local-audio");

    const musicCfg = CONFIG.music || {};
    const videoId = extractYouTubeId(musicCfg.youtubeUrl);
    const startSeconds = Number(musicCfg.startSeconds || 0);
    const endSeconds = musicCfg.endSeconds ? Number(musicCfg.endSeconds) : null;
    const localSrc = (musicCfg.localAudioSrc || "").trim();
    const isFileProtocol = window.location.protocol === "file:";
    const musicBox = createMusicBoxFallback();

    let ytPlayer = null;
    let ytReady = false;
    let wantPlay = false;
    let isPlaying = false;
    let pausedByClip = false;

    setText("music-track-label", musicCfg.trackLabel || "Cozy Christmas Mix");

    function syncUI(playing, customLabel) {
      isPlaying = playing;
      if (widget) {
        widget.classList.toggle("is-playing", playing);
        if (playing) widget.classList.remove("needs-tap");
      }
      if (helpTip && playing) helpTip.hidden = true;
      if (playBtn) playBtn.textContent = playing ? "❚❚" : "▶";
      if (statusText) {
        statusText.textContent =
          customLabel || (playing ? "Đang phát nhạc Noel" : "Bấm ▶ để phát nhạc");
      }
    }

    if (localSrc && localAudio) {
      localAudio.src = localSrc;
      if (tvScreen) tvScreen.classList.add("is-file-mode");
      localAudio.addEventListener("play", () => syncUI(true));
      localAudio.addEventListener("pause", () => syncUI(false));
    } else if (isFileProtocol) {
      if (tvScreen) tvScreen.classList.add("is-file-mode");
      if (fileWarning) fileWarning.hidden = false;
      syncUI(false, "Hộp nhạc Noel (chế độ file)");
    }

    function loadYouTube() {
      if (localSrc || !videoId || isFileProtocol) return;

      window.onYouTubeIframeAPIReady = function () {
        if (!window.YT || !window.YT.Player) return;
        const playerVars = {
          autoplay: 0,
          controls: 0,
          playsinline: 1,
          fs: 0,
          disablekb: 1,
          iv_load_policy: 3,
          rel: 0,
          modestbranding: 1,
          start: startSeconds,
          origin: window.location.origin,
        };
        if (endSeconds) playerVars.end = endSeconds;

        ytPlayer = new window.YT.Player("yt-player", {
          width: "200",
          height: "200",
          videoId,
          playerVars,
          events: {
            onReady: (e) => {
              ytReady = true;
              const iframe = e.target.getIframe && e.target.getIframe();
              if (iframe) {
                iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
                iframe.setAttribute("playsinline", "1");
                iframe.setAttribute("webkit-playsinline", "1");
                iframe.removeAttribute("allowfullscreen");
              }
              if (wantPlay) tryStartYouTube();
            },
            onStateChange: (event) => {
              if (!window.YT) return;
              const st = event.data;
              if (st === window.YT.PlayerState.PLAYING) syncUI(true);
              else if (st === window.YT.PlayerState.PAUSED) syncUI(false);
              else if (st === window.YT.PlayerState.ENDED) {
                ytPlayer.seekTo(startSeconds, true);
                ytPlayer.playVideo();
              }
            },
            onError: () => {
              if (helpTip) helpTip.hidden = false;
              if (widget) widget.classList.add("needs-tap");
              syncUI(false, "Chạm ▶ trên video để nghe");
            },
          },
        });
      };

      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }

    function tryStartYouTube() {
      if (!ytReady || !ytPlayer || typeof ytPlayer.playVideo !== "function") return false;
      try {
        ytPlayer.unMute();
        ytPlayer.setVolume(85);
        ytPlayer.playVideo();
        return true;
      } catch (e) {
        return false;
      }
    }

    function playMusic() {
      wantPlay = true;
      if (widget) widget.classList.remove("is-collapsed");
      if (localSrc && localAudio) {
        localAudio.play().then(() => syncUI(true)).catch(() => syncUI(false, "Bấm ▶ để bật nhạc"));
        return;
      }
      if (isFileProtocol) {
        if (musicBox.start()) syncUI(true, "Đang phát Hộp Nhạc Noel");
        return;
      }
      tryStartYouTube();
      setTimeout(() => {
        if (!isPlaying && wantPlay) {
          if (helpTip) helpTip.hidden = false;
          if (widget) widget.classList.add("needs-tap");
          syncUI(false, "Chạm ▶ giữa video để nghe");
        }
      }, 2200);
    }

    function togglePlay() {
      if (localSrc && localAudio) {
        if (isPlaying) localAudio.pause();
        else localAudio.play().catch(() => {});
        return;
      }
      if (isFileProtocol) {
        if (isPlaying) {
          musicBox.stop();
          syncUI(false, "Hộp nhạc đang tạm dừng");
        } else {
          musicBox.start();
          syncUI(true, "Đang phát Hộp Nhạc Noel");
        }
        return;
      }
      if (!ytReady || !ytPlayer) {
        wantPlay = true;
        if (helpTip) helpTip.hidden = false;
        return;
      }
      if (isPlaying) {
        ytPlayer.pauseVideo();
        pausedByClip = false;
      } else {
        ytPlayer.unMute();
        ytPlayer.setVolume(85);
        ytPlayer.playVideo();
      }
    }

    function pauseForClip() {
      if (!isPlaying) return;
      pausedByClip = true;
      if (localSrc && localAudio) localAudio.pause();
      else if (isFileProtocol) {
        musicBox.stop();
        syncUI(false);
      } else if (ytReady && ytPlayer) ytPlayer.pauseVideo();
    }

    function resumeAfterClip() {
      if (!pausedByClip) return;
      pausedByClip = false;
      if (localSrc && localAudio) localAudio.play().catch(() => {});
      else if (isFileProtocol) {
        musicBox.start();
        syncUI(true, "Đang phát Hộp Nhạc Noel");
      } else if (ytReady && ytPlayer) ytPlayer.playVideo();
    }

    if (endSeconds) {
      setInterval(() => {
        if (ytReady && ytPlayer && isPlaying && typeof ytPlayer.getCurrentTime === "function") {
          if (ytPlayer.getCurrentTime() >= endSeconds) {
            ytPlayer.seekTo(startSeconds, true);
            ytPlayer.playVideo();
          }
        }
      }, 1500);
    }

    if (playBtn) playBtn.addEventListener("click", togglePlay);
    if (collapseBtn && widget) {
      collapseBtn.addEventListener("click", () => {
        const collapsed = widget.classList.toggle("is-collapsed");
        collapseBtn.textContent = collapsed ? "▴" : "▾";
      });
    }

    loadYouTube();
    return { revealAndPlay: playMusic, pauseForClip, resumeAfterClip };
  }

  // =========================================================================
  // 4. ĐỔ TEXT TỪ CONFIG.JS
  // =========================================================================
  function hydrateStaticText() {
    const {
      couple = {},
      treeDecorateSection = {},
      letterSection = {},
      replySection = {},
      hugSection = {},
    } = CONFIG;

    setText("couple-badge", couple.badgeText);
    setText("hero-title", couple.heroTitle);
    setText("hero-subtitle", couple.heroSubtitle);
    setText("hero-subtitle-ep", couple.heroSubtitle);
    setText("distance-note", couple.distanceNote);

    setText("decorate-title", treeDecorateSection.title);
    setText("decorate-subtitle", treeDecorateSection.subtitle);

    setText("letter-section-title", letterSection.sectionTitle);
    setText("letter-section-subtitle", letterSection.sectionSubtitle);
    setText("open-envelope-label", letterSection.openButtonText || "Mở thư");
    setText("letter-greeting", letterSection.greeting);

    setText("reply-title", replySection.title);
    setText("reply-subtitle", replySection.subtitle);
    const textarea = $("reply-textarea");
    if (textarea && replySection.placeholder) textarea.placeholder = replySection.placeholder;
    setText("reply-submit-btn", replySection.submitText);

    setText("hug-btn", hugSection.buttonText);
    setText("coupon-tag", hugSection.couponTag);
    setText("coupon-title", hugSection.couponTitle);
    setText("coupon-text", hugSection.couponText);
    setText("coupon-footer", hugSection.couponFooter);
  }

  function triggerFlashCut(onPeak) {
    const flash = $("nf-flash-layer");
    if (!flash) {
      if (onPeak) onPeak();
      return;
    }
    flash.classList.remove("is-flashing");
    void flash.offsetWidth;
    flash.classList.add("is-flashing");
    setTimeout(() => {
      if (onPeak) onPeak();
    }, 240);
    setTimeout(() => {
      flash.classList.remove("is-flashing");
    }, 1100);
  }

  // =========================================================================
  // 5. INTRO GHÉP CHỮ + RETRO VIDEO 30S + END-CARD UNBOXING
  // =========================================================================
  function createCinemaFlow(musicCtrl) {
    const introCinema = $("nf-intro-cinema");
    const gateStage = $("nf-gate-stage");
    const gateStartBtn = $("nf-gate-start-btn");
    const logoStage = $("nf-logo-stage");
    const loginScreen = $("nf-login-screen");

    const retroCinema = $("nf-retro-cinema");
    const video = $("nf-intro-video");
    const muteBtn = $("nf-reel-mute-btn");
    const skipBtn = $("nf-reel-skip-btn");
    const captionEl = $("nf-reel-caption");
    const progressBar = $("nf-reel-progress-bar");
    const endcard = $("nf-reel-endcard");
    const app = $("nf-app");
    const replayBtn = $("nf-replay-intro-btn");

    let logoTimer = null;
    let endcardTimer = null;
    let reelFinished = false;

    function finishLogoIntro() {
      if (introCinema) introCinema.classList.add("is-done");
      if (loginScreen) loginScreen.classList.remove("is-waiting");
    }

    function runLogoIntro() {
      if (!introCinema || !logoStage || !loginScreen) return;
      clearTimeout(logoTimer);
      if (gateStage) gateStage.hidden = true;
      logoStage.hidden = false;
      introCinema.classList.remove("is-done");
      logoStage.classList.remove("is-zooming");

      // Phát tiếng Tudum vang + bắt đầu nhạc Giáng Sinh ngay trong lượt chạm của người dùng
      playTudumChime();
      musicCtrl.revealAndPlay();

      logoTimer = setTimeout(() => {
        logoStage.classList.add("is-zooming");
        setTimeout(finishLogoIntro, 720);
      }, 2850);
    }

    function updateMuteLabel() {
      if (!muteBtn || !video) return;
      muteBtn.textContent = video.muted ? "Bật tiếng clip" : "Tắt tiếng clip";
    }

    function flashIntoHome() {
      if (reelFinished) return;
      reelFinished = true;
      clearTimeout(endcardTimer);
      triggerFlashCut(() => {
        if (video) video.pause();
        if (endcard) endcard.hidden = true;
        if (retroCinema) retroCinema.hidden = true;
        if (app) app.classList.remove("is-hidden");
        window.scrollTo({ top: 0 });
      });
    }

    function playRetroReel() {
      if (!retroCinema || !video) {
        if (app) app.classList.remove("is-hidden");
        return;
      }
      reelFinished = false;
      clearTimeout(endcardTimer);
      if (endcard) endcard.hidden = true;
      if (progressBar) progressBar.style.width = "0%";
      document.querySelectorAll("video[data-inline-clip]").forEach((v) => v.pause());

      // Bảo đảm nhạc Giáng Sinh phát xuyên suốt khúc video 30s retro này
      musicCtrl.revealAndPlay();

      const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

      triggerFlashCut(() => {
        if (loginScreen) loginScreen.classList.add("is-leaving");
        retroCinema.hidden = false;
        video.currentTime = 0;
        // Trên điện thoại (iOS/Android), phát video có tiếng sẽ bị hệ điều hành cắt mất nhạc YouTube,
        // nên mặc định tắt tiếng clip trên mobile để nhạc Giáng Sinh chạy xuyên suốt (có nút Bật tiếng clip riêng).
        video.muted = isMobile;
        video.volume = 0.45;
        updateMuteLabel();
        video.play().catch(() => {
          video.muted = true;
          updateMuteLabel();
          video.play().catch(() => {});
        });
      });
    }

    if (gateStartBtn) {
      gateStartBtn.addEventListener("click", runLogoIntro);
    }

    if (muteBtn && video) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        if (!video.muted) video.volume = 0.55;
        updateMuteLabel();
        if (video.paused) video.play().catch(() => {});
      });
    }

    if (skipBtn) {
      skipBtn.addEventListener("click", flashIntoHome);
    }

    if (video) {
      video.addEventListener("timeupdate", () => {
        const t = video.currentTime || 0;
        const dur = video.duration || 30;
        if (progressBar) {
          progressBar.style.width = `${Math.min(100, (t / dur) * 100).toFixed(1)}%`;
        }
        if (captionEl) {
          if (t < 10) {
            captionEl.textContent = "Những buổi hẹn bình yên bên nhau";
          } else if (t < 20) {
            captionEl.textContent = "Những món quà tự tay chuẩn bị";
          } else {
            captionEl.textContent = "Và những khoảnh khắc bật cười cùng nhau";
          }
        }
      });

      video.addEventListener("ended", () => {
        if (reelFinished) return;
        if (endcard) {
          endcard.hidden = false;
          endcardTimer = setTimeout(flashIntoHome, 3800);
        } else {
          flashIntoHome();
        }
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", () => {
        playRetroReel();
      });
    }

    return { playRetroReel };
  }

  // =========================================================================
  // 6. QUẢN LÝ 2 HỒ SƠ RIÊNG BIỆT (EM & ANH)
  // =========================================================================
  function initProfilesAndViews(sparkle, musicCtrl, theaterCtrl, cinemaFlow) {
    const loginScreen = $("nf-login-screen");
    const app = $("nf-app");
    const grid = $("nf-profiles-grid");
    const toast = $("nf-profile-toast");
    const switchBtn = $("nf-switch-profile-btn");
    const activeAvatar = $("nf-active-avatar");
    const activeName = $("nf-active-name");

    const viewEm = $("view-em");
    const viewFireplace = $("view-fireplace");
    const viewAdvent = $("view-advent");
    const viewMoments = $("view-moments");
    const viewAnh = $("view-anh");
    const navEm = $("nav-links-em");
    const navAnh = $("nav-links-anh");
    const ambientOrbit = $("ambient-orbit");
    const fireplaceBackBtn = $("fireplace-back-btn");
    const logoBtn = $("nf-logo-btn");

    const viewAnhTree = $("anh-tree-section");
    const viewAnhReply = $("anh-reply-section");

    function switchAnhTab(tabKey) {
      const showReply = tabKey === "reply";
      if (viewAnhTree) viewAnhTree.hidden = showReply;
      if (viewAnhReply) viewAnhReply.hidden = !showReply;

      document.querySelectorAll("[data-anh-tab]").forEach((btn) => {
        const isCurrent = btn.getAttribute("data-anh-tab") === (showReply ? "reply" : "tree");
        if (btn.classList.contains("nf-nav-link-btn") || btn.classList.contains("anh-tab-pill")) {
          btn.classList.toggle("is-active", isCurrent);
        }
        if (btn.hasAttribute("aria-selected")) {
          btn.setAttribute("aria-selected", isCurrent ? "true" : "false");
        }
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
    const emSubpages = {
      fireplace: viewFireplace,
      advent: viewAdvent,
      moments: viewMoments,
    };

    const profiles = CONFIG.netflixProfiles || [];
    let visitedEm = false;
    let nudgedAnhOnce = false;

    function pauseInlineVideos() {
      let hadSound = false;
      document.querySelectorAll("video[data-inline-clip]").forEach((v) => {
        if (!v.muted) {
          hadSound = true;
          v.muted = true;
          const btn = v.parentElement?.querySelector(".video-sound-btn");
          if (btn) btn.textContent = "🔇";
        }
        v.pause();
      });
      if (hadSound) musicCtrl.resumeAfterClip();
    }

    function hideAllEmSubpages() {
      Object.values(emSubpages).forEach((el) => {
        if (el) el.hidden = true;
      });
    }

    function setActiveEmTab(tabKey) {
      if (!navEm) return;
      navEm.querySelectorAll("[data-em-tab]").forEach((btn) => {
        const active = btn.getAttribute("data-em-tab") === tabKey;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-current", active ? "page" : "false");
      });
    }

    function openEmSubpage(pageKey) {
      const targetView = emSubpages[pageKey];
      if (!targetView) return;
      pauseInlineVideos();
      if (theaterCtrl) theaterCtrl.close();
      if (viewEm) viewEm.hidden = true;
      if (viewAnh) viewAnh.hidden = true;
      hideAllEmSubpages();
      targetView.hidden = false;
      setActiveEmTab(pageKey);
      if (ambientOrbit) ambientOrbit.style.display = "none";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function backToEmHome() {
      pauseInlineVideos();
      hideAllEmSubpages();
      if (viewAnh) viewAnh.hidden = true;
      if (viewEm) viewEm.hidden = false;
      setActiveEmTab("home");
      if (ambientOrbit) ambientOrbit.style.display = "";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function switchProfileView(profileId, fromLogin = false) {
      const prof = profiles.find((p) => p.id === profileId) || profiles[0];
      if (!prof) return;

      pauseInlineVideos();
      if (theaterCtrl) theaterCtrl.close();

      if (activeAvatar) activeAvatar.src = prof.avatar;
      if (activeName) activeName.textContent = prof.name;

      const isAnh = prof.id === "anh";
      const brandSub = $("nf-brand-sub");
      if (brandSub) brandSub.hidden = isAnh;
      hideAllEmSubpages();
      if (viewEm) viewEm.hidden = isAnh;
      if (viewAnh) viewAnh.hidden = !isAnh;
      if (navEm) navEm.hidden = isAnh;
      if (navAnh) navAnh.hidden = !isAnh;
      if (isAnh) {
        switchAnhTab("tree");
      } else {
        setActiveEmTab("home");
      }
      if (ambientOrbit) ambientOrbit.style.display = isAnh ? "none" : "";

      if (prof.id === "em") {
        visitedEm = true;
        if (fromLogin) {
          playTudumChime();
          musicCtrl.revealAndPlay();
          if (cinemaFlow) {
            cinemaFlow.playRetroReel();
            return;
          }
        }
      } else if (fromLogin) {
        playTudumChime();
      }

      if (loginScreen) loginScreen.classList.add("is-leaving");
      if (app) app.classList.remove("is-hidden");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (grid) {
      grid.innerHTML = "";
      profiles.forEach((prof) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `nf-profile-card${prof.id === "em" ? " is-suggested" : ""}`;
        btn.innerHTML = `
          <div class="nf-profile-avatar-box">
            <img src="${prof.avatar}" alt="${prof.name}" />
          </div>
          <span class="nf-profile-name">${prof.name}</span>
        `;

        btn.addEventListener("click", () => {
          const rect = btn.getBoundingClientRect();
          sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 18, ["✦", "♥"]);

          if (prof.id === "anh" && !visitedEm && !nudgedAnhOnce) {
            nudgedAnhOnce = true;
            if (toast) {
              toast.textContent = "Em mở hồ sơ Em trước để xem quà nhé (hoặc bấm lại Anh nếu muốn vào luôn).";
            }
            return;
          }

          switchProfileView(prof.id, true);
        });

        grid.appendChild(btn);
      });
    }

    if (switchBtn && loginScreen) {
      switchBtn.addEventListener("click", () => {
        pauseInlineVideos();
        loginScreen.classList.remove("is-leaving");
      });
    }

    document.addEventListener("click", (e) => {
      const switchBtnTarget = e.target.closest("[data-switch-to]");
      if (switchBtnTarget) {
        switchProfileView(switchBtnTarget.getAttribute("data-switch-to"), false);
        return;
      }
      if (e.target.closest("[data-back-em]")) {
        backToEmHome();
        return;
      }
      const anhTabTrigger = e.target.closest("[data-anh-tab]");
      if (anhTabTrigger) {
        switchAnhTab(anhTabTrigger.getAttribute("data-anh-tab"));
        return;
      }
      const episodeTrigger = e.target.closest("[data-open-episode]");
      if (episodeTrigger) {
        const ep = episodeTrigger.getAttribute("data-open-episode");
        if (ep && emSubpages[ep]) {
          openEmSubpage(ep);
        }
      }
    });

    if (fireplaceBackBtn) {
      fireplaceBackBtn.addEventListener("click", backToEmHome);
    }

    if (logoBtn) {
      logoBtn.addEventListener("click", () => {
        const onSubpage = Object.values(emSubpages).some((el) => el && !el.hidden);
        if (onSubpage) {
          backToEmHome();
        } else {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      });
    }
  }

  // =========================================================================
  // 6. RẠP CHIẾU MODAL (CHỈ DÀNH CHO PHONG THƯ TRONG HỒ SƠ EM)
  // =========================================================================
  function createTheaterController() {
    const modal = $("nf-theater-modal");
    const backdrop = $("nf-theater-backdrop");
    const closeBtn = $("nf-theater-close");
    const epPill = $("nf-theater-ep-pill");
    const letterPane = $("ep-letter");

    function openLetter() {
      if (!modal || !letterPane) return;
      document.querySelectorAll("video[data-inline-clip]").forEach((v) => v.pause());
      letterPane.hidden = false;
      if (epPill) epPill.textContent = "Thư Anh Gửi Em";
      modal.hidden = false;
      const dialog = modal.querySelector(".nf-theater-dialog");
      if (dialog) dialog.scrollTop = 0;
    }

    function close() {
      if (modal) modal.hidden = true;
    }

    if (backdrop) backdrop.addEventListener("click", close);
    if (closeBtn) closeBtn.addEventListener("click", close);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) close();
    });

    document.addEventListener("click", (e) => {
      const btn = e.target.closest('[data-open-episode="letter"]');
      if (!btn) return;
      openLetter();
    });

    return { openLetter, close };
  }

  // =========================================================================
  // 7. LIGHTBOX & CLIP MP4
  // =========================================================================
  function createMediaLightbox(musicCtrl) {
    const modal = $("lightbox-modal");
    const backdrop = $("lightbox-backdrop");
    const closeBtn = $("lightbox-close");
    const mediaWrap = $("lightbox-media-wrap");
    const titleEl = $("lightbox-title");
    const captionEl = $("lightbox-caption");

    let activeVideo = null;

    function muteInlineVideos() {
      document.querySelectorAll("video[data-inline-clip]").forEach((v) => {
        if (!v.muted) {
          v.muted = true;
          const btn = v.parentElement?.querySelector(".video-sound-btn");
          if (btn) btn.textContent = "🔇";
        }
      });
    }

    function open({ type, src, title, caption }) {
      if (!modal || !mediaWrap) return;
      muteInlineVideos();
      mediaWrap.innerHTML = "";

      if (type === "video") {
        const video = document.createElement("video");
        video.src = src;
        video.controls = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        // Mặc định tắt tiếng clip khi phóng to để không bị mất nhạc nền Giáng Sinh trên điện thoại
        video.muted = true;
        activeVideo = video;
        video.addEventListener("volumechange", () => {
          if (!video.muted && video.volume > 0) {
            musicCtrl.pauseForClip();
          } else {
            musicCtrl.resumeAfterClip();
          }
        });
        video.play().catch(() => {});
        mediaWrap.appendChild(video);
      } else {
        const img = document.createElement("img");
        img.src = src;
        img.alt = title || "Kỷ niệm Giáng Sinh";
        activeVideo = null;
        mediaWrap.appendChild(img);
      }

      if (titleEl) titleEl.textContent = title || "";
      if (captionEl) captionEl.textContent = caption || "";
      modal.hidden = false;
    }

    function close() {
      if (!modal) return;
      if (activeVideo) {
        activeVideo.pause();
        activeVideo = null;
        musicCtrl.resumeAfterClip();
      }
      if (mediaWrap) mediaWrap.innerHTML = "";
      modal.hidden = true;
    }

    if (backdrop) backdrop.addEventListener("click", close);
    if (closeBtn) closeBtn.addEventListener("click", close);
    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal && !modal.hidden) close();
    });

    function pauseAllInlineClips() {
      document.querySelectorAll("video[data-inline-clip]").forEach((v) => {
        if (!v.paused) v.pause();
      });
    }

    const inlineObserver =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries) => {
              const retroEl = $("nf-retro-cinema");
              const modalEl = $("nf-theater-modal");
              const blocked =
                (retroEl && !retroEl.hidden) ||
                (modalEl && !modalEl.hidden) ||
                (modal && !modal.hidden);
              entries.forEach((entry) => {
                const vid = entry.target;
                if (entry.isIntersecting && !blocked) {
                  vid.play().catch(() => {});
                } else if (!vid.paused) {
                  vid.pause();
                }
              });
            },
            { threshold: 0.25 }
          )
        : null;

    function createInlineClipElement(item) {
      const box = document.createElement("div");
      box.style.position = "relative";
      box.style.width = "100%";
      box.style.height = "100%";

      const video = document.createElement("video");
      video.src = item.src;
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("data-inline-clip", "true");
      video.setAttribute("preload", "metadata");
      if (inlineObserver) inlineObserver.observe(video);

      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "media-zoom-trigger";
      zoomBtn.setAttribute("aria-label", `Phóng to ${item.title}`);
      zoomBtn.addEventListener("click", () => open(item));

      const soundBtn = document.createElement("button");
      soundBtn.type = "button";
      soundBtn.className = "video-sound-btn";
      soundBtn.textContent = "🔇";
      soundBtn.setAttribute("aria-label", "Bật hoặc tắt tiếng video");
      soundBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (video.muted) {
          muteInlineVideos();
          video.muted = false;
          soundBtn.textContent = "🔊";
          musicCtrl.pauseForClip();
          video.play().catch(() => {});
        } else {
          video.muted = true;
          soundBtn.textContent = "🔇";
          musicCtrl.resumeAfterClip();
        }
      });

      box.appendChild(video);
      box.appendChild(zoomBtn);
      box.appendChild(soundBtn);
      return { box, video };
    }

    return { open, createInlineClipElement, pauseAllInlineClips };
  }

  // =========================================================================
  // 8. CÁC HÀNG ẢNH TRONG KHÔNG GIAN EM
  // =========================================================================
  function initAdventRow(sparkle, lightbox) {
    const grid = $("advent-grid");
    const progressEl = $("advent-page-progress");
    const unlockAllBtn = $("unlock-all-advent-btn");
    const boxes = CONFIG.adventBoxes || [];
    if (!grid) return;

    function updateAdventProgress() {
      const openedCount = grid.querySelectorAll(".advent-card.is-opened").length;
      if (progressEl) {
        progressEl.textContent = `Đã mở ${openedCount} / ${boxes.length} ô`;
      }
      if (unlockAllBtn && openedCount >= boxes.length && boxes.length > 0) {
        unlockAllBtn.textContent = "Đã mở đủ 6 ô ✓";
        unlockAllBtn.disabled = true;
      }
    }

    function openAdventCard(card, burstSparkle = true) {
      if (!card || card.classList.contains("is-opened")) return;
      card.classList.add("is-opened");
      const vid = card.querySelector("video");
      if (vid) vid.play().catch(() => {});
      if (burstSparkle) {
        const rect = card.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 14, ["✦", "♥"]);
      }
      updateAdventProgress();
    }

    grid.innerHTML = "";
    boxes.forEach((item) => {
      const card = document.createElement("div");
      card.className = "advent-card";

      const inner = document.createElement("div");
      inner.className = "advent-card-inner";

      const front = document.createElement("button");
      front.type = "button";
      front.className = "advent-face advent-front";
      front.innerHTML = `
        <span class="advent-front-content">
          <span class="advent-day">${item.day}</span>
          <span class="advent-front-title">${item.title}</span>
          <span class="advent-teaser">${item.teaser}</span>
        </span>
      `;
      front.addEventListener("click", () => openAdventCard(card, true));

      const back = document.createElement("div");
      back.className = "advent-face advent-back";
      const mediaBox = document.createElement("div");
      mediaBox.className = "advent-media-box";

      if (item.type === "video") {
        const { box } = lightbox.createInlineClipElement(item);
        mediaBox.appendChild(box);
      } else {
        const img = document.createElement("img");
        img.src = item.src;
        img.alt = item.title;
        img.loading = "lazy";
        img.decoding = "async";
        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "media-zoom-trigger";
        zoomBtn.addEventListener("click", () => lightbox.open(item));
        mediaBox.appendChild(img);
        mediaBox.appendChild(zoomBtn);
      }

      const meta = document.createElement("div");
      meta.className = "advent-back-meta";
      meta.innerHTML = `<h4 class="advent-back-title">${item.title}</h4><span class="advent-back-hint">Chạm để phóng to</span>`;

      back.appendChild(mediaBox);
      back.appendChild(meta);
      inner.appendChild(front);
      inner.appendChild(back);
      card.appendChild(inner);
      grid.appendChild(card);
    });

    updateAdventProgress();

    if (unlockAllBtn) {
      unlockAllBtn.addEventListener("click", () => {
        const remaining = Array.from(grid.querySelectorAll(".advent-card:not(.is-opened)"));
        remaining.forEach((card, idx) => {
          setTimeout(() => openAdventCard(card, idx === remaining.length - 1), idx * 120);
        });
      });
    }
  }

  function buildPosterCard(item, cardClass, mediaClass, capClass, sparkle, lightbox) {
    const card = document.createElement("article");
    card.className = cardClass;
    const media = document.createElement("div");
    media.className = item.contain ? `${mediaClass} is-contain` : mediaClass;

    if (item.type === "video") {
      const { box } = lightbox.createInlineClipElement(item);
      media.appendChild(box);
    } else {
      const img = document.createElement("img");
      img.src = item.src;
      img.alt = item.title || "Kỷ niệm";
      img.loading = "lazy";
      img.decoding = "async";
      const zoomBtn = document.createElement("button");
      zoomBtn.type = "button";
      zoomBtn.className = "media-zoom-trigger";
      zoomBtn.addEventListener("click", () => {
        const rect = card.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, ["✦", "♥"]);
        lightbox.open({
          type: "image",
          src: item.src,
          title: item.title || "Kỷ niệm",
          caption: item.caption || "",
        });
      });
      media.appendChild(img);
      media.appendChild(zoomBtn);
    }

    const cap = document.createElement("div");
    cap.className = capClass;
    cap.innerHTML = `<strong>${item.title || "Kỷ niệm"}</strong><span>${item.caption || ""}</span>`;

    card.appendChild(media);
    card.appendChild(cap);
    return card;
  }

  function initPosterRow(containerId, items, sparkle, lightbox, options = {}) {
    const stage = $(containerId);
    if (!stage || !Array.isArray(items)) return;

    const {
      cardClass = "nf-poster-card",
      mediaClass = "nf-poster-media",
      capClass = "nf-poster-cap",
    } = options;

    stage.innerHTML = "";
    items.forEach((item) => {
      stage.appendChild(buildPosterCard(item, cardClass, mediaClass, capClass, sparkle, lightbox));
    });
  }

  function initMomentsTree(containerId, items, sparkle, lightbox) {
    const stage = $(containerId);
    if (!stage || !Array.isArray(items)) return;

    const tierSizes = [1, 2, 3, 4, 4];
    const ornamentIds = [
      ["acc-star", "acc-bauble-red"],
      ["acc-bell", "acc-bow"],
      ["acc-candy", "acc-snowflake"],
      ["acc-bauble-gold", "acc-heart"],
      ["acc-bow", "acc-bell"],
    ];

    function makeOrnamentBtn(ornId, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "moment-tree-ornament";
      btn.style.animationDelay = `${(idx * 0.35).toFixed(2)}s`;
      btn.setAttribute("aria-label", "Đồ trang trí cây thông");
      btn.innerHTML = getOrnamentSvg(ornId);
      btn.addEventListener("click", (e) => {
        playStockingBellChime(idx % 5, false);
        const rect = btn.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, ["✦", "★", "♥"]);
        e.stopPropagation();
      });
      return btn;
    }

    stage.innerHTML = "";
    let cursor = 0;
    let tierIndex = 0;

    while (cursor < items.length) {
      const count = tierSizes[tierIndex] || 4;
      const slice = items.slice(cursor, cursor + count);
      cursor += slice.length;

      const tier = document.createElement("div");
      tier.className = "moments-tree-tier";
      const widthPct = Math.min(98, 28 + slice.length * 18);
      tier.style.setProperty("--tier-width", `${widthPct}%`);

      const garland = document.createElement("div");
      garland.className = "moments-tier-garland";
      garland.setAttribute("aria-hidden", "true");
      tier.appendChild(garland);

      const row = document.createElement("div");
      row.className = "moments-tier-row";

      const pair = ornamentIds[tierIndex % ornamentIds.length];
      row.appendChild(makeOrnamentBtn(pair[0], tierIndex * 2));

      const cardsWrap = document.createElement("div");
      cardsWrap.className = slice.length === 1 ? "moments-tier-cards is-apex" : "moments-tier-cards";
      slice.forEach((item) => {
        cardsWrap.appendChild(
          buildPosterCard(
            item,
            "moment-polaroid-card",
            "moment-polaroid-frame",
            "moment-polaroid-cap",
            sparkle,
            lightbox
          )
        );
      });
      row.appendChild(cardsWrap);
      row.appendChild(makeOrnamentBtn(pair[1], tierIndex * 2 + 1));

      tier.appendChild(row);
      stage.appendChild(tier);
      tierIndex += 1;
    }

    const starBtn = $("moments-tree-star");
    if (starBtn) {
      starBtn.addEventListener("click", () => {
        playStockingBellChime(4, true);
        const rect = starBtn.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22, ["★", "✦", "♥"]);
      });
    }
  }

  // =========================================================================
  // 9. LÒ SƯỞI & PHONG THƯ (KHÔNG GIAN EM)
  // =========================================================================
  function initFireplaceEpisode(sparkle) {
    const fallingLayer = $("fireplace-falling-layer");
    if (fallingLayer) {
      const pool = [
        ...(CONFIG.locketGallery || []).map((x) => x.src),
        ...(CONFIG.ambientNoelCards || []).map((x) => x.src),
      ].slice(0, 10);

      fallingLayer.innerHTML = "";
      pool.forEach((src, i) => {
        const card = document.createElement("div");
        card.className = "falling-photo-item";
        card.style.left = `${(i * 9.5 + 3) % 92}%`;
        card.style.setProperty("--fall-dur", `${12 + (i % 5) * 2.2}s`);
        card.style.setProperty("--fall-delay", `${-(i * 1.9).toFixed(1)}s`);
        card.style.setProperty("--r-start", `${i % 2 === 0 ? -9 : 8}deg`);
        card.style.setProperty("--r-end", `${i % 2 === 0 ? 11 : -10}deg`);
        card.style.setProperty("--drift-x", `${i % 2 === 0 ? 22 : -22}px`);

        const img = document.createElement("img");
        img.src = src;
        img.alt = "";
        img.decoding = "async";
        card.appendChild(img);
        fallingLayer.appendChild(card);
      });
    }

    const row = $("stockings-row");
    const toast = $("sock-toast");
    const mobileNote = $("mantel-mobile-note");
    const cuePill = $("stocking-cue-pill");
    const progressPill = $("stocking-progress-pill");
    const mantelStage = $("mantel-stage");
    const embersLayer = $("fireplace-embers-layer");
    const wishes = CONFIG.fireplaceWishes || [];
    if (!row) return;

    const litSet = new Set();
    let surgeTimer = null;
    let toastTimer = null;

    function spawnEmbers(count) {
      if (!embersLayer) return;
      for (let i = 0; i < count; i++) {
        const spark = document.createElement("span");
        spark.className = "ember-spark";
        spark.style.left = `${34 + Math.random() * 32}%`;
        spark.style.setProperty("--ex", `${Math.round((Math.random() - 0.5) * 46)}px`);
        spark.style.setProperty("--ember-dur", `${(0.85 + Math.random() * 0.55).toFixed(2)}s`);
        embersLayer.appendChild(spark);
        setTimeout(() => spark.remove(), 1500);
      }
    }

    function refreshStockingStates() {
      const buttons = Array.from(row.querySelectorAll(".stocking-btn"));
      const firstUnlit = buttons.find((b) => !b.classList.contains("is-lit"));
      buttons.forEach((b) => {
        b.classList.toggle("is-next-hint", b === firstUnlit);
      });

      const done = litSet.size === wishes.length && wishes.length > 0;
      if (progressPill) {
        progressPill.textContent = done ? `✓ ${litSet.size} / ${wishes.length}` : `${litSet.size} / ${wishes.length}`;
        progressPill.classList.toggle("is-complete", done);
      }
      if (cuePill) {
        cuePill.textContent = done ? "✨ Đã thắp sáng cả 5 lời nhắn ấm áp" : "✨ Chạm vào từng chiếc tất bên dưới";
        cuePill.classList.toggle("is-complete", done);
      }
      if (mantelStage) {
        mantelStage.setAttribute("data-fire-level", String(Math.min(5, litSet.size)));
        mantelStage.classList.toggle("is-all-lit", done);
      }
    }

    row.innerHTML = "";
    wishes.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "stocking-btn";
      btn.setAttribute("aria-label", `Thắp sáng chiếc tất số ${idx + 1}`);
      btn.style.animationDelay = `${(idx * 0.25).toFixed(2)}s`;
      btn.innerHTML = `
        <svg class="stocking-svg" viewBox="0 0 48 60" aria-hidden="true">
          <path d="M12 10 L32 10 L32 38 C32 45 40 46 40 52 C40 57 32 59 24 57 L14 54 C9 52 9 44 15 41 L15 10 Z" fill="${item.color}" />
          <rect x="10" y="6" width="24" height="10" rx="4" fill="#FBF4EA" />
          <circle class="stocking-glow-dot" cx="22" cy="27" r="4.2" fill="#FFE07D" />
          <path class="stocking-glow-dot" d="M22 19 L23.4 25.6 L30 27 L23.4 28.4 L22 35 L20.6 28.4 L14 27 L20.6 25.6 Z" fill="#FFF7D6" />
        </svg>
        <span class="stocking-badge">${idx + 1}</span>
      `;
      btn.addEventListener("click", (e) => {
        const wasComplete = litSet.size === wishes.length;
        litSet.add(idx);
        const justCompletedAll = !wasComplete && litSet.size === wishes.length;

        row.querySelectorAll(".stocking-btn").forEach((b) => b.classList.remove("is-active"));
        btn.classList.remove("is-just-lit");
        void btn.offsetWidth;
        btn.classList.add("is-active", "is-lit", "is-just-lit");

        playStockingBellChime(idx, justCompletedAll);
        refreshStockingStates();

        const msg = `Chiếc tất ${idx + 1}/${wishes.length}: ${item.label}`;
        if (toast) {
          toast.textContent = msg;
          toast.classList.remove("is-toast-pop");
          void toast.offsetWidth;
          toast.classList.add("is-toast-pop");
          clearTimeout(toastTimer);
          toastTimer = setTimeout(() => toast.classList.remove("is-toast-pop"), 900);
        }
        if (mobileNote) {
          mobileNote.hidden = false;
          mobileNote.textContent = msg;
        }

        if (mantelStage) {
          mantelStage.classList.remove("is-ember-surge");
          void mantelStage.offsetWidth;
          mantelStage.classList.add("is-ember-surge");
          clearTimeout(surgeTimer);
          surgeTimer = setTimeout(() => mantelStage.classList.remove("is-ember-surge"), 800);
        }
        spawnEmbers(justCompletedAll ? 14 : 7);

        const rect = btn.getBoundingClientRect();
        sparkle.burst(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          justCompletedAll ? 22 : 14,
          ["✦", "♥", "★"]
        );
        e.stopPropagation();
      });
      row.appendChild(btn);
    });

    refreshStockingStates();
  }

  function initLetterEpisode(sparkle, lightbox) {
    const wrapper = $("envelope-wrapper");
    const openBtn = $("open-envelope-btn");
    const stage = $("opened-letter-stage");
    const ring = $("card-photos-ring");
    const segmentPill = $("segment-pill");
    const segmentText = $("letter-segment-text");
    const closingEl = $("letter-closing");
    const prevSegBtn = $("prev-segment-btn");
    const nextSegBtn = $("next-segment-btn");

    const segments = CONFIG.letterSection?.segments || [];
    const photos = CONFIG.letterSection?.photos || [];
    let segIdx = 0;
    const viewedPhotos = new Set();

    function updatePhotoCue() {
      if (!ring) return;
      const cards = ring.querySelectorAll(".card-ring-photo");
      let nextUnviewed = -1;
      for (let i = 0; i < cards.length; i++) {
        if (!viewedPhotos.has(i)) {
          nextUnviewed = i;
          break;
        }
      }
      cards.forEach((c, i) => c.classList.toggle("is-next-cue", i === nextUnviewed));
    }

    if (ring) {
      ring.innerHTML = "";
      photos.forEach((photo, idx) => {
        const card = document.createElement("article");
        card.className = `card-ring-photo p-pos-${idx}`;
        if (photo.style === "strip") card.classList.add("is-strip");
        if (photo.style === "cutout") card.classList.add("is-cutout");

        const orderBadge = document.createElement("span");
        orderBadge.className = "card-ring-order";
        orderBadge.textContent = String(idx + 1);

        const frame = document.createElement("div");
        frame.className = "card-ring-frame";
        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.title;
        img.loading = "lazy";
        img.decoding = "async";

        const zoomBtn = document.createElement("button");
        zoomBtn.type = "button";
        zoomBtn.className = "media-zoom-trigger";
        zoomBtn.addEventListener("click", () => {
          viewedPhotos.add(idx);
          card.classList.add("is-viewed");
          orderBadge.textContent = "✓";
          updatePhotoCue();
          const rect = card.getBoundingClientRect();
          sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, ["♥", "✦"]);
          lightbox.open({
            type: "image",
            src: photo.src,
            title: `${idx + 1}. ${photo.title}`,
            caption: photo.caption,
          });
        });

        frame.appendChild(img);
        frame.appendChild(zoomBtn);

        const cap = document.createElement("div");
        cap.className = "card-ring-cap";
        cap.textContent = photo.title;

        card.appendChild(orderBadge);
        card.appendChild(frame);
        card.appendChild(cap);
        ring.appendChild(card);
      });
      updatePhotoCue();
    }

    function renderSegment() {
      const seg = segments[segIdx];
      if (!seg) return;
      if (segmentPill) segmentPill.textContent = seg.tag || `Đoạn ${segIdx + 1} / ${segments.length}`;
      if (segmentText) segmentText.textContent = seg.text;
      if (closingEl) {
        if (seg.closing) {
          closingEl.hidden = false;
          closingEl.textContent = seg.closing;
        } else {
          closingEl.hidden = true;
        }
      }
      if (prevSegBtn) prevSegBtn.hidden = segIdx === 0;
      if (nextSegBtn) {
        if (segIdx >= segments.length - 1) {
          nextSegBtn.textContent = "Hết thư";
          nextSegBtn.disabled = true;
        } else {
          nextSegBtn.disabled = false;
          nextSegBtn.textContent = "Đọc tiếp →";
        }
      }
    }

    if (openBtn && wrapper && stage) {
      openBtn.addEventListener("click", () => {
        wrapper.classList.add("is-open");
        const rect = openBtn.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 20, ["♥", "✦"]);
        setTimeout(() => {
          stage.hidden = false;
          renderSegment();
        }, 280);
      });
    }
    if (prevSegBtn) {
      prevSegBtn.addEventListener("click", () => {
        if (segIdx > 0) {
          segIdx -= 1;
          renderSegment();
        }
      });
    }
    if (nextSegBtn) {
      nextSegBtn.addEventListener("click", () => {
        if (segIdx < segments.length - 1) {
          segIdx += 1;
          renderSegment();
        }
      });
    }
  }

  // =========================================================================
  // 10. ĐỒNG BỘ FIREBASE + CÂY THÔNG TEXTURE THẬT & TẤM THƯ (KHÔNG GIAN ANH)
  // =========================================================================
  function getFirebaseBase() {
    return (CONFIG.firebaseDbUrl || "").trim().replace(/\/+$/, "");
  }

  async function firebaseRead(path) {
    const base = getFirebaseBase();
    if (!base) return null;
    try {
      const res = await fetch(`${base}/${path}.json`);
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }

  async function firebaseWrite(path, payload, method = "PUT") {
    const base = getFirebaseBase();
    if (!base) return false;
    try {
      const res = await fetch(`${base}/${path}.json`, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      return res.ok;
    } catch (e) {
      return false;
    }
  }

  // Mã hóa / giải mã link chia sẻ kỷ niệm (?share=...) hoạt động không cần server
  let openedFromShareLink = false;

  function encodeShareToken(obj) {
    const bytes = new TextEncoder().encode(JSON.stringify(obj));
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function decodeShareToken(token) {
    const b64 = token.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((token.length + 3) % 4);
    const bin = atob(b64);
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function importShareFromUrl() {
    try {
      const token = new URLSearchParams(window.location.search).get("share");
      if (!token) return false;
      const data = decodeShareToken(token);
      if (!data || typeof data !== "object") return false;
      openedFromShareLink = true;

      const accessories = CONFIG.treeDecorateSection?.accessories || [];
      if (Array.isArray(data.t)) {
        const treeItems = data.t.map((p) => {
          const meta = accessories.find((a) => a.id === p.i);
          return {
            id: p.i,
            label: meta ? meta.label : "Phụ kiện",
            x: Number(p.x || 50),
            y: Number(p.y || 50),
            rot: Number(p.r || 0),
          };
        });
        localStorage.setItem("noel_shared_tree_v3", JSON.stringify(treeItems));
      }
      if (Array.isArray(data.r)) {
        localStorage.setItem("noel_bae_replies_v1", JSON.stringify(data.r));
      }
      if (Array.isArray(data.c)) {
        localStorage.setItem("noelflix_claimed_coupons_v1", JSON.stringify(data.c));
      }
      if (typeof data.h === "number") {
        localStorage.setItem("noel_remote_hug_count_v2", String(data.h));
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  function buildCurrentShareUrl() {
    let tree = [];
    let replies = [];
    let coupons = [];
    let hugs = 0;
    try {
      tree = JSON.parse(localStorage.getItem("noel_shared_tree_v3") || "[]");
      replies = JSON.parse(localStorage.getItem("noel_bae_replies_v1") || "[]");
      coupons = JSON.parse(localStorage.getItem("noelflix_claimed_coupons_v1") || "[]");
      hugs = Number(localStorage.getItem("noel_remote_hug_count_v2") || 0);
    } catch (e) {}
    const payload = {
      t: Array.isArray(tree) ? tree.map((p) => ({ i: p.id, x: p.x, y: p.y, r: p.rot || 0 })) : [],
      r: Array.isArray(replies) ? replies.slice(0, 6) : [],
      c: Array.isArray(coupons) ? coupons : [],
      h: hugs,
    };
    const token = encodeShareToken(payload);
    return `${window.location.origin}${window.location.pathname}?share=${token}`;
  }

  function renderRealisticBareTree(canvas) {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;

    // Seed cố định để tán lá kim hiển thị đồng đều, tự nhiên mỗi lần tải
    let seed = 24122026;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }

    ctx.clearRect(0, 0, w, h);

    // Nền đêm ấm nhẹ phía sau tán thông
    const bgGrad = ctx.createRadialGradient(w * 0.5, h * 0.44, 30, w * 0.5, h * 0.52, w * 0.72);
    bgGrad.addColorStop(0, "rgba(38, 88, 66, 0.34)");
    bgGrad.addColorStop(0.55, "rgba(18, 36, 29, 0.52)");
    bgGrad.addColorStop(1, "rgba(15, 8, 10, 0.96)");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Vầng sáng nền đất
    const floorGrad = ctx.createRadialGradient(w * 0.5, h * 0.89, 10, w * 0.5, h * 0.89, 250);
    floorGrad.addColorStop(0, "rgba(243, 212, 162, 0.2)");
    floorGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = floorGrad;
    ctx.beginPath();
    ctx.ellipse(w * 0.5, h * 0.89, 240, 40, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thân gỗ có vân vỏ cây + chậu đế gỗ mộc
    const trunkGrad = ctx.createLinearGradient(w * 0.45, 0, w * 0.55, 0);
    trunkGrad.addColorStop(0, "#3b1f14");
    trunkGrad.addColorStop(0.45, "#673a25");
    trunkGrad.addColorStop(1, "#2e160d");
    ctx.fillStyle = trunkGrad;
    ctx.fillRect(w * 0.46, h * 0.75, w * 0.08, h * 0.14);

    ctx.strokeStyle = "rgba(30, 14, 8, 0.55)";
    ctx.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const bx = w * 0.465 + rand() * w * 0.068;
      ctx.beginPath();
      ctx.moveTo(bx, h * 0.755);
      ctx.lineTo(bx + (rand() - 0.5) * 4, h * 0.88);
      ctx.stroke();
    }

    // Chân đế chậu gỗ ấm
    const potGrad = ctx.createLinearGradient(0, h * 0.85, 0, h * 0.92);
    potGrad.addColorStop(0, "#6d3b27");
    potGrad.addColorStop(1, "#3b1c11");
    ctx.fillStyle = potGrad;
    ctx.beginPath();
    ctx.moveTo(w * 0.41, h * 0.855);
    ctx.lineTo(w * 0.59, h * 0.855);
    ctx.lineTo(w * 0.565, h * 0.915);
    ctx.lineTo(w * 0.435, h * 0.915);
    ctx.closePath();
    ctx.fill();

    // Hai hộp quà nhỏ dưới gốc cây
    function drawGift(gx, gy, gw, gh, boxCol, ribCol) {
      ctx.fillStyle = boxCol;
      ctx.fillRect(gx, gy, gw, gh);
      ctx.fillStyle = "rgba(0,0,0,0.22)";
      ctx.fillRect(gx + gw * 0.65, gy, gw * 0.35, gh);
      ctx.fillStyle = ribCol;
      ctx.fillRect(gx + gw * 0.42, gy, gw * 0.16, gh);
      ctx.fillRect(gx, gy + gh * 0.38, gw, gh * 0.16);
    }
    drawGift(w * 0.25, h * 0.835, 76, 62, "#8f1d2c", "#e4bd6d");
    drawGift(w * 0.635, h * 0.845, 68, 54, "#1b4d39", "#f4e5d2");

    // Vẽ từng cành thông với hàng nghìn lá kim xếp tầng dày đặc tạo texture thật
    function drawNeedleCluster(x, y, dirAngle, len, color, width) {
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(dirAngle) * len, y + Math.sin(dirAngle) * len);
      ctx.stroke();
    }

    function drawBough(x0, y0, x1, y1, fullness) {
      const dx = x1 - x0;
      const dy = y1 - y0;
      const baseAngle = Math.atan2(dy, dx);
      const steps = Math.max(12, Math.floor(Math.hypot(dx, dy) / 7));

      // Cành gỗ sẫm phía trong
      ctx.strokeStyle = "#192d1f";
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo((x0 + x1) * 0.5, (y0 + y1) * 0.5 + 10, x1, y1);
      ctx.stroke();

      const darkTones = ["#0a2419", "#0f3223", "#143d2c"];
      const midTones = ["#1a5039", "#1f5b42", "#26694c"];
      const tipTones = ["#2f7858", "#3a8764", "#4f9b78"];

      for (let s = 0; s <= steps; s++) {
        const t = s / steps;
        const bx = x0 + dx * t;
        const by = y0 + dy * t + Math.sin(t * Math.PI) * 8;
        const needleCount = Math.round((8 + fullness * 5) * (0.65 + (1 - t * 0.35)));

        for (let n = 0; n < needleCount; n++) {
          const side = n % 2 === 0 ? 1 : -1;
          const spread = (0.35 + rand() * 0.85) * side;
          const angle = baseAngle + spread;
          const len = (13 + rand() * 17) * (1 - t * 0.25);

          const layerPick = rand();
          let color;
          if (layerPick < 0.42) color = darkTones[Math.floor(rand() * darkTones.length)];
          else if (layerPick < 0.82) color = midTones[Math.floor(rand() * midTones.length)];
          else color = tipTones[Math.floor(rand() * tipTones.length)];

          drawNeedleCluster(bx + (rand() - 0.5) * 4, by + (rand() - 0.5) * 4, angle, len, color, 1.3 + rand() * 1.1);
        }
      }
    }

    // 15 tầng cành từ dưới lên đỉnh ngọn cây (cây thông mộc, chưa gắn đèn hay phụ kiện)
    const tiers = 15;
    const topY = h * 0.1;
    const bottomY = h * 0.785;

    for (let i = 0; i < tiers; i++) {
      const progress = i / (tiers - 1); // 0 = đáy rộng -> 1 = ngọn
      const cy = bottomY - progress * (bottomY - topY);
      const halfSpan = (1 - progress * 0.86) * (w * 0.41) + 18;
      const boughDrop = 34 * (1 - progress * 0.55);

      // Cành chính trái & phải
      drawBough(w * 0.5, cy - 8, w * 0.5 - halfSpan, cy + boughDrop, 1.1 - progress * 0.4);
      drawBough(w * 0.5, cy - 8, w * 0.5 + halfSpan, cy + boughDrop, 1.1 - progress * 0.4);

      // Các nhánh phụ xòe giữa tán tạo độ rậm tự nhiên
      if (halfSpan > 56) {
        drawBough(w * 0.5, cy + 4, w * 0.5 - halfSpan * 0.56, cy + boughDrop * 1.08, 0.95);
        drawBough(w * 0.5, cy + 4, w * 0.5 + halfSpan * 0.56, cy + boughDrop * 1.08, 0.95);
      }
      drawBough(w * 0.5, cy, w * 0.5 + (rand() - 0.5) * 26, cy + boughDrop * 0.85, 0.85);
    }

    // Chùm lá kim thẳng đứng trên đỉnh ngọn
    drawBough(w * 0.5, topY + 18, w * 0.5, topY - 26, 0.8);
  }

  function initTreeDecorator(sparkle) {
    const tray = $("accessory-tray");
    const treeCanvasWrap = $("decorate-tree-canvas");
    const treeArtCanvas = $("realistic-tree-canvas");
    const lightsGlowLayer = $("tree-lights-glow-layer");
    const placedLayer = $("placed-ornaments-layer");
    const counterEl = $("decorate-counter");
    const statusMsg = $("decorate-status-msg");
    const angleBadge = $("decorate-angle-badge");
    const rotateLeftBtn = $("rotate-left-btn");
    const rotateResetBtn = $("rotate-reset-btn");
    const rotateRightBtn = $("rotate-right-btn");
    const removeSelBtn = $("remove-selected-btn");
    const undoBtn = $("undo-ornament-btn");
    const clearBtn = $("clear-ornament-btn");
    const downloadTreeBtn = $("download-tree-btn");

    const accessories = CONFIG.treeDecorateSection?.accessories || [];
    const TREE_STORAGE_KEY = "noel_shared_tree_v3";
    if (!tray || !treeCanvasWrap || !placedLayer) return;

    renderRealisticBareTree(treeArtCanvas);

    let selectedAcc = accessories[0] || null;
    let pendingRot = 0;
    let activePlacedIdx = -1;
    let suppressNextTreeClick = false;
    let placedItems = [];
    try {
      const saved = JSON.parse(localStorage.getItem(TREE_STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) placedItems = saved;
    } catch (e) {}

    let treeSyncTimer = null;
    function savePlaced(immediateCloud = false) {
      try {
        localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(placedItems));
      } catch (e) {}
      if (!getFirebaseBase()) return;
      clearTimeout(treeSyncTimer);
      const pushCloud = () => {
        firebaseWrite("tree", { items: placedItems, updatedAt: Date.now() }, "PUT");
      };
      if (immediateCloud) {
        pushCloud();
      } else {
        treeSyncTimer = setTimeout(pushCloud, 350);
      }
    }

    function updateAngleUi() {
      const hasSel = activePlacedIdx >= 0 && activePlacedIdx < placedItems.length;
      const deg = hasSel ? (placedItems[activePlacedIdx].rot || 0) : pendingRot;
      if (angleBadge) angleBadge.textContent = `${deg}°`;
      if (removeSelBtn) removeSelBtn.hidden = !hasSel;
    }

    function applyRotation(deltaOrReset) {
      const hasSel = activePlacedIdx >= 0 && activePlacedIdx < placedItems.length;
      if (hasSel) {
        const current = placedItems[activePlacedIdx].rot || 0;
        const next = deltaOrReset === null ? 0 : current + deltaOrReset;
        placedItems[activePlacedIdx].rot = ((next % 360) + 360) % 360;
        if (placedItems[activePlacedIdx].rot > 180) placedItems[activePlacedIdx].rot -= 360;
        savePlaced();

        const btn = placedLayer.children[activePlacedIdx];
        const rotBox = btn?.querySelector(".ornament-rot-box");
        if (rotBox) rotBox.style.transform = `rotate(${placedItems[activePlacedIdx].rot}deg)`;
        if (lightsGlowLayer && lightsGlowLayer.children[activePlacedIdx]) {
          // giữ ánh sáng đúng tâm vị trí món
        }
        if (statusMsg) statusMsg.textContent = `Đã xoay "${placedItems[activePlacedIdx].label}" góc ${placedItems[activePlacedIdx].rot}°.`;
      } else {
        pendingRot = deltaOrReset === null ? 0 : pendingRot + deltaOrReset;
        if (pendingRot > 180) pendingRot -= 360;
        if (pendingRot < -180) pendingRot += 360;
        if (statusMsg) statusMsg.textContent = `Góc gắn kế tiếp: ${pendingRot}°. Chạm lên cây để đặt.`;
      }
      updateAngleUi();
    }

    function renderPlaced(newestIndex = -1) {
      placedLayer.innerHTML = "";
      if (lightsGlowLayer) lightsGlowLayer.innerHTML = "";

      placedItems.forEach((p, idx) => {
        const meta = accessories.find((a) => a.id === p.id);
        const isLight = meta?.kind === "light";
        const isGarland = p.id === "acc-light-garland";
        const isStrand = p.id === "acc-light-multi";
        const rot = Number(p.rot || 0);

        let poolEl = null;
        if (isLight && lightsGlowLayer) {
          poolEl = document.createElement("span");
          poolEl.className = `tree-light-pool${isGarland ? " is-garland" : isStrand ? " is-strand" : ""}`;
          poolEl.style.left = `${p.x}%`;
          poolEl.style.top = `${p.y}%`;
          poolEl.style.setProperty("--pool-glow", meta.glow || "rgba(255, 224, 130, 0.56)");
          poolEl.style.animationDelay = `${((idx * 0.25) % 1.8).toFixed(2)}s`;
          lightsGlowLayer.appendChild(poolEl);
        }

        const el = document.createElement("button");
        el.type = "button";
        const sizeClass = isGarland ? " is-garland" : isStrand ? " is-strand" : "";
        const justClass = idx === newestIndex ? " is-just-placed" : "";
        const editClass = idx === activePlacedIdx ? " is-editing" : "";
        el.className = `placed-ornament-item${isLight ? " is-light" : ""}${sizeClass}${justClass}${editClass}`;
        el.style.left = `${p.x}%`;
        el.style.top = `${p.y}%`;
        el.innerHTML = `<span class="ornament-rot-box" style="transform: rotate(${rot}deg);">${getOrnamentSvg(p.id)}</span>`;
        el.title = `${p.label} (chạm để chọn/xoay, kéo để di chuyển, bấm đúp để gỡ)`;

        // Kéo di chuyển mượt mà hoặc chạm để chọn xoay
        el.addEventListener("pointerdown", (ev) => {
          ev.stopPropagation();
          activePlacedIdx = idx;
          placedLayer.querySelectorAll(".placed-ornament-item").forEach((n, j) => n.classList.toggle("is-editing", j === idx));
          updateAngleUi();

          const startX = ev.clientX;
          const startY = ev.clientY;
          let moved = false;

          function onMove(moveEv) {
            if (!moved && Math.hypot(moveEv.clientX - startX, moveEv.clientY - startY) < 4) return;
            moved = true;
            const rect = treeCanvasWrap.getBoundingClientRect();
            const nx = Math.max(8, Math.min(92, ((moveEv.clientX - rect.left) / rect.width) * 100));
            const ny = Math.max(5, Math.min(89, ((moveEv.clientY - rect.top) / rect.height) * 100));
            p.x = Number(nx.toFixed(1));
            p.y = Number(ny.toFixed(1));
            el.style.left = `${p.x}%`;
            el.style.top = `${p.y}%`;
            if (poolEl) {
              poolEl.style.left = `${p.x}%`;
              poolEl.style.top = `${p.y}%`;
            }
          }

          function onUp() {
            window.removeEventListener("pointermove", onMove);
            window.removeEventListener("pointerup", onUp);
            if (moved) {
              suppressNextTreeClick = true;
              savePlaced();
              if (statusMsg) statusMsg.textContent = `Đã dời "${p.label}" sang vị trí mới.`;
            } else if (statusMsg) {
              statusMsg.textContent = `Đang chọn "${p.label}" (${p.rot || 0}°) — dùng nút Xoay góc hoặc kéo di chuyển.`;
            }
          }

          window.addEventListener("pointermove", onMove);
          window.addEventListener("pointerup", onUp);
        });

        el.addEventListener("dblclick", (ev) => {
          ev.stopPropagation();
          placedItems.splice(idx, 1);
          activePlacedIdx = -1;
          savePlaced();
          renderPlaced(-1);
        });

        el.addEventListener("click", (ev) => ev.stopPropagation());
        placedLayer.appendChild(el);
      });

      if (counterEl) counterEl.textContent = `Đã gắn ${placedItems.length} món`;
      updateAngleUi();
    }

    function placeAt(clientX, clientY, acc) {
      if (!acc) return;
      const rect = treeCanvasWrap.getBoundingClientRect();
      const xPct = Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100));
      const yPct = Math.max(5, Math.min(88, ((clientY - rect.top) / rect.height) * 100));
      placedItems.push({
        id: acc.id,
        label: acc.label,
        x: Number(xPct.toFixed(1)),
        y: Number(yPct.toFixed(1)),
        rot: pendingRot,
      });
      activePlacedIdx = placedItems.length - 1;
      savePlaced();
      renderPlaced(activePlacedIdx);
      playStockingBellChime(placedItems.length % 5, false);
      sparkle.burst(clientX, clientY, 10, acc.kind === "light" ? ["✦", "★"] : ["✦", "♥"]);
      if (statusMsg) statusMsg.textContent = `Đã gắn "${acc.label}". Bấm ↺ / ↻ nếu muốn xoay góc hoặc kéo chỉnh vị trí.`;
    }

    tray.innerHTML = "";
    accessories.forEach((acc, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.draggable = true;
      btn.className = `accessory-btn${idx === 0 ? " is-selected" : ""}`;
      btn.innerHTML = `${getOrnamentSvg(acc.id)}<span>${acc.label}</span>`;

      btn.addEventListener("click", () => {
        tray.querySelectorAll(".accessory-btn").forEach((b) => b.classList.remove("is-selected"));
        btn.classList.add("is-selected");
        selectedAcc = acc;
        activePlacedIdx = -1;
        placedLayer.querySelectorAll(".placed-ornament-item").forEach((n) => n.classList.remove("is-editing"));
        updateAngleUi();
      });
      btn.addEventListener("dragstart", (e) => {
        selectedAcc = acc;
        if (e.dataTransfer) e.dataTransfer.setData("text/plain", acc.id);
      });
      tray.appendChild(btn);
    });

    treeCanvasWrap.addEventListener("click", (e) => {
      if (suppressNextTreeClick) {
        suppressNextTreeClick = false;
        return;
      }
      if (e.target.closest(".placed-ornament-item")) return;
      placeAt(e.clientX, e.clientY, selectedAcc);
    });
    treeCanvasWrap.addEventListener("dragover", (e) => e.preventDefault());
    treeCanvasWrap.addEventListener("drop", (e) => {
      e.preventDefault();
      placeAt(e.clientX, e.clientY, selectedAcc);
    });

    if (rotateLeftBtn) rotateLeftBtn.addEventListener("click", () => applyRotation(-15));
    if (rotateRightBtn) rotateRightBtn.addEventListener("click", () => applyRotation(15));
    if (rotateResetBtn) rotateResetBtn.addEventListener("click", () => applyRotation(null));
    if (removeSelBtn) {
      removeSelBtn.addEventListener("click", () => {
        if (activePlacedIdx >= 0 && activePlacedIdx < placedItems.length) {
          placedItems.splice(activePlacedIdx, 1);
          activePlacedIdx = -1;
          savePlaced();
          renderPlaced(-1);
        }
      });
    }

    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        if (placedItems.length > 0) {
          placedItems.pop();
          activePlacedIdx = placedItems.length - 1;
          savePlaced();
          renderPlaced(-1);
        }
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", () => {
        placedItems = [];
        activePlacedIdx = -1;
        pendingRot = 0;
        savePlaced(true);
        renderPlaced(-1);
        if (statusMsg) statusMsg.textContent = "Đã gỡ hết đồ, cây thông mộc sẵn sàng để em gắn lại.";
      });
    }

    async function exportTreePng() {
      if (!treeArtCanvas) return;
      const snap = document.createElement("canvas");
      snap.width = treeArtCanvas.width;
      snap.height = treeArtCanvas.height;
      const sctx = snap.getContext("2d");
      sctx.drawImage(treeArtCanvas, 0, 0);

      for (const p of placedItems) {
        const meta = accessories.find((a) => a.id === p.id);
        const px = (p.x / 100) * snap.width;
        const py = (p.y / 100) * snap.height;
        const isLight = meta?.kind === "light";
        const isGarland = p.id === "acc-light-garland";
        const isStrand = p.id === "acc-light-multi";

        if (isLight) {
          const rx = isGarland ? 146 : isStrand ? 108 : 74;
          const ry = isGarland ? 64 : isStrand ? 54 : 74;
          const g = sctx.createRadialGradient(px, py, 2, px, py, rx);
          g.addColorStop(0, meta.glow || "rgba(255, 224, 130, 0.72)");
          g.addColorStop(1, "rgba(255, 224, 130, 0)");
          sctx.save();
          sctx.translate(px, py);
          sctx.scale(1, ry / rx);
          sctx.fillStyle = g;
          sctx.beginPath();
          sctx.arc(0, 0, rx, 0, Math.PI * 2);
          sctx.fill();
          sctx.restore();
        }

        const wPx = (isGarland ? 136 : isStrand ? 92 : isLight ? 34 : 32) * (snap.width / 355);
        const hPx = (isGarland ? 44 : isStrand ? 36 : isLight ? 34 : 32) * (snap.width / 355);
        const rawSvg = getOrnamentSvg(p.id).replace("<svg ", '<svg xmlns="http://www.w3.org/2000/svg" ');
        const blob = new Blob([rawSvg], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        try {
          const img = new Image();
          await new Promise((resolve) => {
            img.onload = resolve;
            img.onerror = resolve;
            img.src = url;
          });
          sctx.save();
          sctx.translate(px, py);
          sctx.rotate(((Number(p.rot || 0)) * Math.PI) / 180);
          sctx.drawImage(img, -wPx / 2, -hPx / 2, wPx, hPx);
          sctx.restore();
        } finally {
          URL.revokeObjectURL(url);
        }
      }

      sctx.font = "600 18px Georgia, serif";
      sctx.fillStyle = "rgba(243, 212, 162, 0.85)";
      sctx.textAlign = "right";
      sctx.fillText("NOELFLIX • 24.12.2026", snap.width - 22, snap.height - 20);

      const link = document.createElement("a");
      link.download = "cay-thong-giang-sinh.png";
      link.href = snap.toDataURL("image/png");
      link.click();

      playStockingBellChime(4, true);
      if (statusMsg) statusMsg.textContent = "Đã tải ảnh cây thông về máy để gửi cho anh rồi.";
    }

    if (downloadTreeBtn) {
      downloadTreeBtn.addEventListener("click", () => {
        exportTreePng().catch(() => {
          if (statusMsg) statusMsg.textContent = "Chưa tải được ảnh, em thử bấm lại hoặc dùng nút Tạo link nhé.";
        });
      });
    }

    renderPlaced(-1);

    if (!openedFromShareLink) {
      firebaseRead("tree").then((data) => {
        if (data && Array.isArray(data.items)) {
          placedItems = data.items;
          activePlacedIdx = -1;
          try {
            localStorage.setItem(TREE_STORAGE_KEY, JSON.stringify(placedItems));
          } catch (e) {}
          renderPlaced(-1);
          if (placedItems.length > 0 && statusMsg) {
            statusMsg.textContent = `Đã tải cây thông (${placedItems.length} món) đồng bộ Online.`;
          }
        }
      });
    }
  }

  function initAnhWishesSection(sparkle) {
    const moodHost = $("mood-chips");
    const form = $("reply-form");
    const textarea = $("reply-textarea");
    const copyBtn = $("copy-reply-btn");
    const statusEl = $("reply-save-status");
    const listEl = $("saved-replies-list");
    const syncBadge = $("sync-badge");

    const replyCfg = CONFIG.replySection || {};
    const STORAGE_KEY = "noel_bae_replies_v1";
    const endpoint = (replyCfg.cloudEndpointUrl || "").trim() || (getFirebaseBase() ? `${getFirebaseBase()}/replies.json` : "");

    let selectedMood = (replyCfg.quickMoods && replyCfg.quickMoods[0]) || "Giáng Sinh an lành";
    let localReplies = [];
    try {
      localReplies = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (!Array.isArray(localReplies)) localReplies = [];
    } catch (e) {
      localReplies = [];
    }

    if (moodHost && Array.isArray(replyCfg.quickMoods)) {
      moodHost.innerHTML = "";
      replyCfg.quickMoods.forEach((mood, idx) => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = `mood-chip${idx === 0 ? " is-selected" : ""}`;
        chip.textContent = mood;
        chip.addEventListener("click", () => {
          moodHost.querySelectorAll(".mood-chip").forEach((c) => c.classList.remove("is-selected"));
          chip.classList.add("is-selected");
          selectedMood = mood;
        });
        moodHost.appendChild(chip);
      });
    }

    function renderReplies(items) {
      if (!listEl) return;
      if (items.length === 0) {
        listEl.innerHTML = '<p class="empty-replies-note">Chưa có lời chúc nào được gửi.</p>';
        return;
      }
      listEl.innerHTML = "";
      items.forEach((entry) => {
        const box = document.createElement("article");
        box.className = "saved-reply-item";
        const meta = document.createElement("div");
        meta.className = "saved-reply-meta";
        const moodSpan = document.createElement("span");
        moodSpan.textContent = entry.mood || "Lời chúc của em";
        const timeSpan = document.createElement("span");
        timeSpan.textContent = entry.time || "";
        meta.appendChild(moodSpan);
        meta.appendChild(timeSpan);

        const body = document.createElement("p");
        body.className = "saved-reply-text";
        body.textContent = entry.message || "";
        box.appendChild(meta);
        box.appendChild(body);
        listEl.appendChild(box);
      });
      if (copyBtn && items[0]) copyBtn.hidden = false;
    }

    async function loadCloudReplies() {
      if (!endpoint || openedFromShareLink) {
        renderReplies(localReplies);
        if (openedFromShareLink && syncBadge) syncBadge.textContent = "Mở từ link chia sẻ";
        return;
      }
      try {
        const res = await fetch(endpoint);
        const data = await res.json();
        let remoteList = [];
        if (Array.isArray(data)) remoteList = data;
        else if (data && typeof data === "object") remoteList = Object.values(data).reverse();
        if (remoteList.length > 0) {
          localReplies = remoteList;
          localStorage.setItem(STORAGE_KEY, JSON.stringify(localReplies));
        }
        if (syncBadge) syncBadge.textContent = "Đã đồng bộ Online";
      } catch (e) {
        if (syncBadge) syncBadge.textContent = "Lưu trên trình duyệt";
      }
      renderReplies(localReplies);
    }

    if (form && textarea) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = textarea.value.trim();
        if (!msg) return;
        const now = new Date().toLocaleString("vi-VN", {
          hour: "2-digit",
          minute: "2-digit",
          day: "2-digit",
          month: "2-digit",
        });
        const entry = { mood: selectedMood, message: msg, time: now };
        localReplies.unshift(entry);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(localReplies));
        } catch (err) {}
        renderReplies(localReplies);
        textarea.value = "";
        if (statusEl) statusEl.textContent = "Đã dán dấu sáp và gửi lời nhắn lên hộp thư chung.";
        if (copyBtn) copyBtn.hidden = false;
        playStockingBellChime(4, true);

        const rect = form.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + 80, 18, ["♥", "✦"]);

        if (endpoint) {
          try {
            await fetch(endpoint, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(entry),
            });
            if (syncBadge) syncBadge.textContent = "Đã đồng bộ Online";
          } catch (err) {
            if (syncBadge) syncBadge.textContent = "Lưu trên trình duyệt";
          }
        }
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const latest = localReplies[0];
        if (!latest) return;
        const formatted = `[${latest.mood} - ${latest.time}]\n${latest.message}`;
        try {
          await navigator.clipboard.writeText(formatted);
          if (statusEl) statusEl.textContent = "Đã sao chép lời chúc.";
        } catch (err) {
          if (statusEl) statusEl.textContent = "Em chọn và sao chép trực tiếp đoạn chữ bên dưới.";
        }
      });
    }

    loadCloudReplies();

    const hugBtn = $("hug-btn");
    const hugCountEl = $("hug-count");
    const hugToast = $("hug-toast");
    const hugMsgs = CONFIG.hugSection?.hugMessages || [];
    const HUG_KEY = "noel_remote_hug_count_v2";
    let hugCount = 0;
    try {
      hugCount = Number(localStorage.getItem(HUG_KEY) || 0);
    } catch (e) {}
    if (hugCountEl) hugCountEl.textContent = String(hugCount);

    if (hugBtn) {
      hugBtn.addEventListener("click", () => {
        hugCount += 1;
        if (hugCountEl) hugCountEl.textContent = String(hugCount);
        try {
          localStorage.setItem(HUG_KEY, String(hugCount));
        } catch (e) {}
        firebaseWrite("hugs", { count: hugCount, updatedAt: Date.now() }, "PUT");
        if (hugToast && hugMsgs.length > 0) {
          hugToast.textContent = hugMsgs[(hugCount - 1) % hugMsgs.length];
        }
        const rect = hugBtn.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, ["♥", "✦"]);
      });
    }

    if (!openedFromShareLink) {
      firebaseRead("hugs").then((data) => {
        if (data && typeof data.count === "number" && data.count > hugCount) {
          hugCount = data.count;
          if (hugCountEl) hugCountEl.textContent = String(hugCount);
          try {
            localStorage.setItem(HUG_KEY, String(hugCount));
          } catch (e) {}
        }
      });
    }
  }

  // =========================================================================
  // 10B. PHẦN DƯỚI TRANG CHỦ: PHIẾU HẸN BÙ, QUẢ CẦU TUYẾT & GÓC CHILL
  // =========================================================================
  function initDateCoupons(sparkle) {
    const grid = $("coupon-grid");
    const badge = $("coupon-progress-badge");
    const coupons = CONFIG.dateCoupons || [];
    if (!grid || coupons.length === 0) return;

    const STORAGE_KEY = "noelflix_claimed_coupons_v1";
    let claimed = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) claimed = new Set(saved);
    } catch (e) {}

    function updateCounter() {
      if (!badge) return;
      const done = claimed.size === coupons.length;
      badge.textContent = done
        ? `✓ Đã giữ trọn ${claimed.size} / ${coupons.length} kèo`
        : `Đã giữ ${claimed.size} / ${coupons.length} kèo`;
      badge.classList.toggle("is-complete", done);
    }

    function renderCoupons() {
      grid.innerHTML = "";
      coupons.forEach((item, idx) => {
        const card = document.createElement("button");
        card.type = "button";
        const isClaimed = claimed.has(idx);
        card.className = `coupon-ticket${isClaimed ? " is-claimed" : ""}`;
        card.innerHTML = `
          <div class="coupon-main">
            <span class="coupon-code">${item.code}</span>
            <h4 class="coupon-title">${item.title}</h4>
            <p class="coupon-desc">${item.desc}</p>
          </div>
          <div class="coupon-stub">
            <span class="coupon-validity">${item.validity}</span>
            <span class="coupon-seal">${isClaimed ? "ĐÃ GIỮ KÈO ✓" : "GIỮ VÉ NÀY"}</span>
          </div>
        `;

        card.addEventListener("click", () => {
          const sealEl = card.querySelector(".coupon-seal");
          if (claimed.has(idx)) {
            claimed.delete(idx);
            card.classList.remove("is-claimed");
            if (sealEl) sealEl.textContent = "GIỮ VÉ NÀY";
          } else {
            claimed.add(idx);
            card.classList.add("is-claimed");
            if (sealEl) sealEl.textContent = "ĐÃ GIỮ KÈO ✓";
            playStockingBellChime(idx % 5, claimed.size === coupons.length);
            const rect = card.getBoundingClientRect();
            sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, ["✦", "♥", "★"]);
          }
          const arr = Array.from(claimed);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
          } catch (e) {}
          firebaseWrite("coupons", { claimed: arr, updatedAt: Date.now() }, "PUT");
          updateCounter();
        });

        grid.appendChild(card);
      });
      updateCounter();
    }

    renderCoupons();

    if (!openedFromShareLink) {
      firebaseRead("coupons").then((data) => {
        if (data && Array.isArray(data.claimed)) {
          claimed = new Set(data.claimed);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(claimed)));
          } catch (e) {}
          renderCoupons();
        }
      });
    }
  }

  function initSnowglobe(sparkle, snowSprites) {
    const globeBtn = $("snowglobe-btn");
    const shakeBtn = $("snowglobe-shake-btn");
    const noteEl = $("snowglobe-note");
    const countEl = $("snowglobe-count");
    const canvas = $("globe-snow-canvas");
    const charmEl = globeBtn ? globeBtn.querySelector(".globe-mini-photo") : null;
    const viewEm = $("view-em");
    const notes = CONFIG.snowglobeNotes || [];

    let shakes = 0;
    let swirlingBoost = 0;

    // Vật lý thả tự do cho quả ảnh tròn trôi & nảy trong vòm cầu thủy tinh
    const domeRadius = 92;
    const charmRadius = 31;
    const maxDist = domeRadius - charmRadius;
    const cx = 97;
    const cy = 97;
    let px = cx;
    let py = 64;
    let pvx = 0.52;
    let pvy = 0.36;
    let prot = 0;
    let pvr = 0.4;

    if (canvas) {
      const ctx = canvas.getContext("2d");
      const w = (canvas.width = 194);
      const h = (canvas.height = 194);
      const flakes = Array.from({ length: 76 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        size: 3 + Math.random() * 5.5,
        vy: 0.38 + Math.random() * 0.72,
        vx: (Math.random() - 0.5) * 0.4,
        alpha: 0.48 + Math.random() * 0.48,
        sprite: Math.random() < 0.38 ? snowSprites.soft : snowSprites.crisp,
      }));

      let lastTick = 0;
      function tick(now) {
        requestAnimationFrame(tick);
        if (document.hidden || (viewEm && viewEm.hidden)) return;
        if (now - lastTick < 24) return;
        lastTick = now;

        if (swirlingBoost > 0) swirlingBoost *= 0.955;
        ctx.clearRect(0, 0, w, h);

        for (const f of flakes) {
          if (swirlingBoost > 0.25) {
            const dx = f.x - cx;
            const dy = f.y - cy;
            f.x += (-dy * 0.045 * swirlingBoost) + (Math.random() - 0.5) * swirlingBoost * 0.9;
            f.y += (dx * 0.045 * swirlingBoost) - swirlingBoost * 0.42 + (Math.random() - 0.5) * swirlingBoost * 0.5;
          } else {
            f.x += f.vx + Math.sin(now * 0.002 + f.y * 0.05) * 0.24;
            f.y += f.vy;
          }
          if (f.y > h + 6) {
            f.y = -6;
            f.x = Math.random() * w;
          }
          if (f.y < -8) {
            f.y = h + 4;
            f.x = Math.random() * w;
          }
          if (f.x > w + 6) f.x = -6;
          if (f.x < -6) f.x = w + 6;

          ctx.globalAlpha = f.alpha;
          ctx.drawImage(f.sprite, f.x - f.size * 0.5, f.y - f.size * 0.5, f.size, f.size);
        }
        ctx.globalAlpha = 1;

        // Cập nhật vị trí thả tự do của quả ảnh bên trong cầu
        if (charmEl) {
          pvx *= 0.986;
          pvy *= 0.986;
          pvr *= 0.985;
          const speed = Math.hypot(pvx, pvy);
          if (speed < 0.48) {
            pvx += Math.sin(now * 0.0011) * 0.035;
            pvy += Math.cos(now * 0.0009) * 0.03;
          }
          px += pvx;
          py += pvy;
          prot += pvr;

          const dx = px - cx;
          const dy = py - cy;
          const dist = Math.hypot(dx, dy);
          if (dist > maxDist && dist > 0) {
            const nx = dx / dist;
            const ny = dy / dist;
            px = cx + nx * maxDist;
            py = cy + ny * maxDist;
            const dot = pvx * nx + pvy * ny;
            if (dot > 0) {
              pvx = (pvx - 2 * dot * nx) * 0.88;
              pvy = (pvy - 2 * dot * ny) * 0.88;
              pvr = (pvx * 0.65) - (pvy * 0.35);
            }
          }
          charmEl.style.transform = `translate3d(${(px - charmRadius).toFixed(1)}px, ${(py - charmRadius).toFixed(1)}px, 0) rotate(${prot.toFixed(1)}deg)`;
        }
      }
      requestAnimationFrame(tick);
    }

    let shakeTimer = null;
    function triggerShake(sourceEl) {
      shakes += 1;
      swirlingBoost = 7.4;
      const angle = Math.random() * Math.PI * 2;
      const kick = 5.6 + Math.random() * 3.2;
      pvx += Math.cos(angle) * kick;
      pvy += Math.sin(angle) * kick - 2.4;
      pvr = (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 6);
      if (globeBtn) {
        globeBtn.classList.remove("is-shaking");
        void globeBtn.offsetWidth;
        globeBtn.classList.add("is-shaking");
        clearTimeout(shakeTimer);
        shakeTimer = setTimeout(() => globeBtn.classList.remove("is-shaking"), 920);
      }
      if (countEl) countEl.textContent = `${shakes} lần lắc`;
      if (noteEl && notes.length > 0) {
        noteEl.textContent = notes[(shakes - 1) % notes.length];
      }
      playStockingBellChime((shakes - 1) % 5, false);
      const rect = (sourceEl || globeBtn)?.getBoundingClientRect();
      if (rect) {
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 22, ["❄", "✦", "♥"]);
      }
    }

    if (globeBtn) globeBtn.addEventListener("click", () => triggerShake(globeBtn));
    if (shakeBtn) shakeBtn.addEventListener("click", () => triggerShake(globeBtn));
  }

  function initCozyNightCorner(sparkle) {
    const bulbsRow = $("night-bulbs-row");
    const allBtn = $("night-lights-all-btn");
    const mugBtn = $("cocoa-mug-btn");
    const heartsLayer = $("cocoa-hearts-layer");
    const noteEl = $("night-chill-note");
    const bulbItems = CONFIG.nightBulbNotes || [];

    if (bulbsRow && bulbItems.length > 0) {
      bulbsRow.innerHTML = "";
      bulbItems.forEach((b, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "night-bulb-btn";
        btn.style.setProperty("--bulb-color", b.color);
        btn.style.animationDelay = `${(idx * 0.28).toFixed(2)}s`;
        btn.setAttribute("aria-label", `Bật bóng đèn số ${idx + 1}`);
        btn.innerHTML = `<span class="bulb-cap"></span><span class="bulb-glass"></span>`;

        btn.addEventListener("click", () => {
          btn.classList.toggle("is-lit");
          const litCount = bulbsRow.querySelectorAll(".night-bulb-btn.is-lit").length;
          if (allBtn) {
            const allOn = litCount === bulbItems.length;
            allBtn.classList.toggle("is-active", allOn);
            allBtn.textContent = allOn ? "Đang sáng hết ✨" : "Bật hết đèn";
          }
          playStockingBellChime(idx % 5, litCount === bulbItems.length);
          if (noteEl) noteEl.textContent = b.label;
          const rect = btn.getBoundingClientRect();
          sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 10, ["✦", "★"]);
        });

        bulbsRow.appendChild(btn);
      });

      if (allBtn) {
        allBtn.addEventListener("click", () => {
          const allButtons = Array.from(bulbsRow.querySelectorAll(".night-bulb-btn"));
          const everyOn = allButtons.every((el) => el.classList.contains("is-lit"));
          allButtons.forEach((el) => el.classList.toggle("is-lit", !everyOn));
          allBtn.classList.toggle("is-active", !everyOn);
          allBtn.textContent = !everyOn ? "Đang sáng hết ✨" : "Bật hết đèn";
          if (!everyOn) {
            playStockingBellChime(4, true);
            if (noteEl) noteEl.textContent = "Bật sáng trưng hết dây đèn rồi đấy, ngủ ngon nha bé ơi.";
          } else if (noteEl) {
            noteEl.textContent = "Tắt bớt đèn cho em dễ ngủ nhé.";
          }
        });
      }
    }

    if (mugBtn) {
      let stirCount = 0;
      const cocoaNotes = [
        "Khuấy ly cacao nóng cho tay bớt lạnh nào, nhớ thổi nhẹ kẻo bỏng lưỡi!",
        "Ngọt vừa đủ chưa hay để anh gửi thêm một viên kẹo bông?",
        "Uống từng ngụm nhỏ thôi rồi rúc vào chăn ngủ cho ngon nhé.",
        "Ly cacao này pha riêng cho công chúa giữ ấm đêm Noel đấy!",
      ];
      mugBtn.addEventListener("click", () => {
        stirCount += 1;
        mugBtn.classList.remove("is-stirred");
        void mugBtn.offsetWidth;
        mugBtn.classList.add("is-stirred");
        playStockingBellChime(stirCount % 5, false);

        if (heartsLayer) {
          for (let i = 0; i < 4; i++) {
            const h = document.createElement("span");
            h.className = "cocoa-heart-dot";
            h.textContent = i % 2 === 0 ? "♥" : "✦";
            h.style.left = `${40 + Math.random() * 20}%`;
            h.style.setProperty("--ex", `${Math.round((Math.random() - 0.5) * 34)}px`);
            heartsLayer.appendChild(h);
            setTimeout(() => h.remove(), 1200);
          }
        }
        if (noteEl) {
          noteEl.textContent = cocoaNotes[(stirCount - 1) % cocoaNotes.length];
        }
        const rect = mugBtn.getBoundingClientRect();
        sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 12, ["♥", "✦"]);
      });
    }
  }

  // =========================================================================
  // 11. KHỞI TẠO TOÀN BỘ
  // =========================================================================
  document.addEventListener("DOMContentLoaded", () => {
    hydrateStaticText();
    importShareFromUrl();
    const snowSprites = createSnowSprites();
    initSnowCanvas(snowSprites);
    initBillboardSnowCanvas(snowSprites);

    const sparkle = createSparkleSystem();
    const musicCtrl = createMusicController();
    const lightbox = createMediaLightbox(musicCtrl);
    const theaterCtrl = createTheaterController();

    initAmbientOrbit(lightbox);
    const cinemaFlow = createCinemaFlow(musicCtrl);
    initProfilesAndViews(sparkle, musicCtrl, theaterCtrl, cinemaFlow);

    // Dữ liệu cho không gian Em
    initAdventRow(sparkle, lightbox);
    initMomentsTree("floating-gallery-stage", CONFIG.floatingMemories || [], sparkle, lightbox);
    const locketData = (CONFIG.locketGallery || []).map((c, idx) => ({
      src: c.src,
      title: c.title || `Khoảnh khắc ${idx + 1}`,
      caption: c.caption,
      type: "image",
    }));
    initPosterRow("nf-extras-track", locketData, sparkle, lightbox);
    initFireplaceEpisode(sparkle);
    initLetterEpisode(sparkle, lightbox);
    initDateCoupons(sparkle);
    initSnowglobe(sparkle, snowSprites);
    initCozyNightCorner(sparkle);

    // Dữ liệu cho không gian Anh
    initTreeDecorator(sparkle);
    initAnhWishesSection(sparkle);

    const navbar = $("nf-navbar");
    window.addEventListener("scroll", () => {
      if (navbar) navbar.classList.toggle("is-scrolled", window.scrollY > 24);
    });

    // Nút tạo link chia sẻ kỷ niệm (?share=...) chứa cây thông, lá thư và kèo hẹn
    document.addEventListener("click", async (e) => {
      const shareBtn = e.target.closest("[data-copy-share-link]");
      if (!shareBtn) return;
      const shareUrl = buildCurrentShareUrl();
      const rect = shareBtn.getBoundingClientRect();
      sparkle.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, 16, ["✦", "♥"]);
      playStockingBellChime(3, true);

      const treeStatus = $("decorate-status-msg");
      const replyStatus = $("reply-save-status");
      try {
        await navigator.clipboard.writeText(shareUrl);
        if (treeStatus) treeStatus.textContent = "Đã copy link cây thông & lá thư — dán gửi cho anh nhé!";
        if (replyStatus) replyStatus.textContent = "Đã copy link kỷ niệm — dán gửi anh qua tin nhắn nhé!";
      } catch (err) {
        window.prompt("Copy đường link kỷ niệm bên dưới gửi cho anh nhé:", shareUrl);
      }
    });

    // Nút lướt trái/phải cho từng hàng ảnh (hoạt động mượt trên cả điện thoại và laptop)
    document.addEventListener("click", (e) => {
      const arrow = e.target.closest("[data-scroll-row]");
      if (!arrow) return;
      const track = $(arrow.getAttribute("data-scroll-row"));
      if (!track) return;
      const dir = Number(arrow.getAttribute("data-dir") || 1);
      const step = Math.max(220, Math.round(track.clientWidth * 0.75));
      track.scrollBy({ left: dir * step, behavior: "smooth" });
    });
  });
})();
