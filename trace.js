(function () {
  "use strict";

  // 1. Interactive Hero Five-Line Score & subtle measure playhead
  const stage = document.querySelector(".score-stage");
  if (stage) {
    const controls = stage.querySelector(".score-controls");
    const buttons = controls ? [...controls.querySelectorAll("button[data-event-choice]")] : [];
    const phrases = [...stage.querySelectorAll(".phrase[data-phrase]")];
    const note = stage.querySelector(".trace-note");
    const playheadLine = stage.querySelector(".playhead-line");
    const playheadDot = stage.querySelector(".playhead-dot");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const notes = {
      all: "Three-measure frame cadence: 128 B OLED pages → 2,272 B RGB565 strips → 0 B/frame bus silence at rest.",
      mono1: "Measure I · 128×64 SSD1306 / SH1106 OLED renders in a 128 B stack page buffer (8× less RAM, 0 B heap).",
      rgb565: "Measure II · 284×240 ST7789 SPI TFT streams 4-line RGB565 strips in 2,272 B of stack RAM (60× less RAM).",
      idle: "Measure III · Animator dirty-rect tracking converges after transitions to 0 B/frame bus traffic.",
    };

    const anchors = {
      mono1: { min: 126, max: 306, restX: 214 },
      rgb565: { min: 340, max: 534, restX: 432 },
      idle: { min: 568, max: 706, restX: 654 },
      all: { min: 126, max: 706, restX: 214 },
    };

    const keyframes = [
      [126, 124],
      [144, 124],
      [190, 108],
      [236, 92],
      [282, 76],
      [324, 80],
      [360, 84],
      [396, 92],
      [432, 100],
      [468, 108],
      [512, 68],
      [552, 88],
      [588, 108],
      [620, 92],
      [654, 82],
      [706, 92],
    ];

    function pitchAt(x) {
      if (x <= keyframes[0][0]) return keyframes[0][1];
      for (let i = 1; i < keyframes.length; i++) {
        const [x1, y1] = keyframes[i];
        if (x <= x1) {
          const [x0, y0] = keyframes[i - 1];
          const t = (x - x0) / (x1 - x0 || 1);
          const s = t * t * (3 - 2 * t);
          return y0 + (y1 - y0) * s;
        }
      }
      return keyframes[keyframes.length - 1][1];
    }

    function setPlayhead(x) {
      if (!playheadLine || !playheadDot) return;
      const y = pitchAt(x);
      playheadLine.setAttribute("x1", x.toFixed(1));
      playheadLine.setAttribute("x2", x.toFixed(1));
      playheadDot.setAttribute("cx", x.toFixed(1));
      playheadDot.setAttribute("cy", y.toFixed(1));
    }

    let currentMode = stage.dataset.event || "all";
    let startTs = performance.now();

    function selectMode(mode) {
      currentMode = mode;
      stage.dataset.event = mode;
      if (note && notes[mode]) {
        note.textContent = notes[mode];
      }
      for (const btn of buttons) {
        btn.setAttribute("aria-pressed", String(btn.dataset.eventChoice === mode));
      }
      startTs = performance.now();
      if (reducedMotion.matches) {
        setPlayhead((anchors[mode] || anchors.all).restX);
      }
    }

    for (const btn of buttons) {
      btn.addEventListener("click", () => selectMode(btn.dataset.eventChoice));
    }

    for (const phrase of phrases) {
      phrase.addEventListener("click", () => {
        const target = phrase.dataset.phrase;
        selectMode(currentMode === target ? "all" : target);
      });
    }

    if (controls) {
      controls.hidden = false;
    }

    function tick(now) {
      if (!reducedMotion.matches) {
        const range = anchors[currentMode] || anchors.all;
        const duration = currentMode === "all" ? 7200 : 3200;
        const progress = ((now - startTs) % duration) / duration;
        const x = range.min + (range.max - range.min) * progress;
        setPlayhead(x);
      }
      requestAnimationFrame(tick);
    }

    setPlayhead((anchors[currentMode] || anchors.all).restX);
    if (!reducedMotion.matches) {
      requestAnimationFrame(tick);
    }
  }

  // 2. Interactive Four-Beat CLI Staff <-> CLI Movement Cards coupling
  const cliStaff = document.querySelector(".cli-staff-svg");
  if (cliStaff) {
    const beats = [...cliStaff.querySelectorAll(".cli-beat[data-beat]")];
    const cards = [...document.querySelectorAll(".workflow-step[data-step]")];
    let pinnedBeat = null;

    function applyCliBeat(beat) {
      if (beat) {
        cliStaff.dataset.activeBeat = beat;
      } else {
        delete cliStaff.dataset.activeBeat;
      }
      for (const card of cards) {
        card.classList.toggle("is-active", card.dataset.step === beat);
      }
    }

    for (const beatEl of beats) {
      const id = beatEl.dataset.beat;
      beatEl.addEventListener("mouseenter", () => {
        if (!pinnedBeat) applyCliBeat(id);
      });
      beatEl.addEventListener("mouseleave", () => {
        if (!pinnedBeat) applyCliBeat(null);
      });
      beatEl.addEventListener("click", () => {
        pinnedBeat = pinnedBeat === id ? null : id;
        applyCliBeat(pinnedBeat);
        if (pinnedBeat) {
          const targetCard = cards.find((c) => c.dataset.step === id);
          if (targetCard) {
            targetCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      });
    }

    for (const card of cards) {
      const id = card.dataset.step;
      card.addEventListener("mouseenter", () => {
        if (!pinnedBeat) applyCliBeat(id);
      });
      card.addEventListener("mouseleave", () => {
        if (!pinnedBeat) applyCliBeat(null);
      });
      card.addEventListener("click", (ev) => {
        if (ev.target.closest("button")) return;
        pinnedBeat = pinnedBeat === id ? null : id;
        applyCliBeat(pinnedBeat);
      });
    }
  }

  // 3. Copy-to-clipboard buttons (hero command pill & workflow snippets)
  for (const btn of document.querySelectorAll("[data-copy-target], .copy-button, .copy-snippet")) {
    btn.addEventListener("click", async () => {
      const container = btn.closest(".install-command, .workflow-step");
      const code = container ? container.querySelector("pre code") : null;
      if (!code) return;
      const original = btn.dataset.label || btn.textContent;
      btn.dataset.label = original;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = "copied";
        btn.dataset.copied = "true";
        setTimeout(() => {
          btn.textContent = original;
          delete btn.dataset.copied;
        }, 1600);
      } catch {
        btn.textContent = "select";
      }
    });
  }

  // 4. Left-gutter floating score TOC on wide screens
  const toc = document.querySelector(".page-toc");
  const hero = document.querySelector(".hero");
  if (toc && hero) {
    const links = [...toc.querySelectorAll("a[href^='#']")];
    const targets = links
      .map((link) => ({ link, el: document.getElementById(link.getAttribute("href").slice(1)) }))
      .filter((item) => item.el);

    function updateToc() {
      const pastHero = hero.getBoundingClientRect().bottom < window.innerHeight * 0.45;
      toc.classList.toggle("visible", pastHero);

      const readingLine = window.innerHeight * 0.3;
      let current = targets[0] || null;
      for (const item of targets) {
        if (item.el.getBoundingClientRect().top <= readingLine) {
          current = item;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4 && targets.length) {
        current = targets[targets.length - 1];
      }
      for (const item of targets) {
        item.link.classList.toggle("active", item === current);
      }
    }

    window.addEventListener("scroll", updateToc, { passive: true });
    window.addEventListener("resize", updateToc, { passive: true });
    updateToc();
  }
})();
