/* =========================================================
   Ziad Beyaly, portfolio
   Hero canvas (live OLS fit), reveal, counters, timeline,
   skill graph with drag-to-scroll inside its box.
   ========================================================= */
(function () {
  "use strict";

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.prototype.slice.call(r.querySelectorAll(s));
  const SVGNS = "http://www.w3.org/2000/svg";

  function S(tag, attrs, parent) {
    const el = document.createElementNS(SVGNS, tag);
    if (attrs) Object.keys(attrs).forEach(k => el.setAttribute(k, attrs[k]));
    if (parent) parent.appendChild(el);
    return el;
  }
  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); }
  /* colours come from CSS so one palette swap carries through the charts */
  const cssVar = (n, fb) => (getComputedStyle(document.documentElement).getPropertyValue(n).trim() || fb);
  /* language: the english string is the fallback, the key finds the arabic one */
  const T = (k, en) => (window.I18N ? window.I18N.t(k, en) : en);
  const isRTL = () => document.documentElement.getAttribute("dir") === "rtl";

  /* ---------------- reveal on scroll ---------------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      // a section jumped past with an anchor link still has to be visible
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      e.target.classList.add("in");
      revealIO.unobserve(e.target);
      setTimeout(() => e.target.classList.add("settled"), 2600);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function observeReveals() { $$(".reveal:not(.in)").forEach(el => revealIO.observe(el)); }

  /* ---------------- counters ---------------- */
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) return;
      counterIO.unobserve(e.target);
      runCounter(e.target);
    });
  }, { threshold: 0.5 });
  function runCounter(el) {
    const end = parseFloat(el.dataset.count);
    el.dataset.counted = "1";
    if (reduced) { el.textContent = String(end); return; }
    const dur = 1400, t0 = performance.now();
    (function tick(t) {
      const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 4);
      el.textContent = String(Math.round(end * k));
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  }
  $$("[data-count]").forEach(el => counterIO.observe(el));

  /* ---------------- nav ---------------- */
  const nav = $("#nav");
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 30), { passive: true });
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") !== "true";
    burger.setAttribute("aria-expanded", String(open));
    links.classList.toggle("open", open);
  });
  links.addEventListener("click", e => {
    if (e.target.tagName === "A") { burger.setAttribute("aria-expanded", "false"); links.classList.remove("open"); }
  });
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      $$(".nav__links a").forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secIO.observe(s));

  /* ---------------- typed line ---------------- */
  (function typing() {
    const el = $("#typed"), txt = "ziad.describe()";
    if (reduced) { el.textContent = txt; return; }
    let i = 0;
    setTimeout(function step() {
      el.textContent = txt.slice(0, ++i);
      if (i < txt.length) setTimeout(step, 60 + Math.random() * 55);
    }, 500);
  })();

  /* ---------------- tooltip ---------------- */
  const tip = $("#tooltip");
  function showTip(html, x, y) {
    tip.innerHTML = html;
    tip.classList.add("show");
    const w = tip.offsetWidth, h = tip.offsetHeight;
    let left = x + 14, top = y - h - 12;
    if (left + w > innerWidth - 10) left = x - w - 14;
    if (top < 10) top = y + 18;
    tip.style.left = left + "px";
    tip.style.top = top + "px";
  }
  function hideTip() { tip.classList.remove("show"); }

  /* ---------------- languages (CEFR scale, 6 dots) ---------------- */
  const LANGS = [
    { name: "Arabic", key: "lang.ar", level: "native", lvl: "lvl.native", dots: 6 },
    { name: "English", key: "lang.en", level: "full professional", lvl: "lvl.full", dots: 5 },
    { name: "German", key: "lang.de", level: "limited working", lvl: "lvl.limited", dots: 3 }
  ];
  function renderLangs() {
    $("#cefr").innerHTML = LANGS.map(c => `
    <li><span>${T(c.key, c.name)}</span>
      <span class="cefr__dots" aria-hidden="true">${Array.from({ length: 6 }, (_, i) =>
        `<i class="${i < c.dots ? "on" : ""}" style="transition-delay:${0.2 + i * 0.07}s"></i>`).join("")}</span>
      <span class="cefr__lvl">${T(c.lvl, c.level)}</span></li>`).join("");
  }
  renderLangs();

  /* ---------------- experience cards ---------------- */
  const XP = [
    {
      dates: "Feb 2026 – Jul 2026", current: true,
      role: "Mentor", org: "The German University in Cairo (GUC)", place: "Cairo · hybrid",
      bullets: [
        "Mentored bachelor's projects in AI and machine learning for fraud and anomaly detection in financial data, covering preprocessing, feature engineering, model development and evaluation.",
        "Guided students on handling imbalanced datasets, feature selection and model evaluation.",
        "Coached students on interpreting model output as fraud-risk insight and on presenting AI/ML findings clearly."
      ],
      tags: ["ML mentoring", "Imbalanced data", "Model evaluation"]
    },
    {
      dates: "Sep 2024 – Jun 2025",
      role: "Academic Tutor", org: "The German University in Cairo (GUC)", place: "Cairo · on-site",
      bullets: [
        "Tutored undergraduate Computer Science Engineering students in programming and core computer science concepts, one to one and in groups.",
        "Guided students in debugging code and building problem-solving strategies, and prepared them for quizzes, exams and technical assessments.",
        "Worked with faculty to support course delivery and address students' academic needs."
      ],
      tags: ["Programming", "Debugging", "Teaching"]
    },
    {
      dates: "Jun 2022 – Sep 2022",
      role: "Software Testing Engineer", org: "Concord for Engineering & Contracting", place: "Cairo · internship",
      bullets: [
        "Created and maintained testing documentation (test plans, test cases, bug reports) to track defects.",
        "Performed security and vulnerability testing on front-end and back-end functionality.",
        "Documented the code and wrote user guides so future developers could maintain and extend it."
      ],
      tags: ["Testing", "Documentation", "Security testing"]
    },
    {
      dates: "Feb 2022 – May 2022",
      role: "Full Stack Engineer", org: "Concord for Engineering & Contracting", place: "Cairo · internship",
      bullets: [
        "Built responsive front-end and back-end features in HTML, CSS, JavaScript, React, Node.js and MySQL.",
        "Provided technical support and troubleshooting to end users, with regular maintenance, bug fixes and security patches."
      ],
      tags: ["React", "Node.js", "MySQL"]
    }
  ];
  function renderXP() {
    $("#xpList").innerHTML = XP.map((x, i) => `
    <article class="xp__card reveal">
      <span class="xp__dates">${x.current ? '<span class="pulse"></span>' : ""}${T("xp" + (i + 1) + ".dates", x.dates)}</span>
      <h3>${T("xp" + (i + 1) + ".role", x.role)}</h3>
      <div class="xp__org">${T("xp" + (i + 1) + ".org", x.org)} · ${T("xp" + (i + 1) + ".place", x.place)}</div>
      <ul class="bul">${x.bullets.map((b, j) => `<li>${T("xp" + (i + 1) + ".b" + (j + 1), b)}</li>`).join("")}</ul>
      <ul class="chips chips--sm mono">${x.tags.map((t, j) => `<li>${T("xp" + (i + 1) + ".t" + (j + 1), t)}</li>`).join("")}</ul>
    </article>`).join("");
    observeReveals();
  }
  renderXP();

  /* ---------------- certifications ---------------- */
  const CERTS = [
    ["Data Analysis Course", "Cisco"],
    ["The Data Science Course: Complete Data Science Bootcamp", "Udemy"],
    ["The AI Agents Bootcamp", "Udemy"],
    ["PMP Certification Training Course", "PMI (PMP candidate)"]
  ];
  function renderCerts() {
    $("#certList").innerHTML = CERTS.map((c, i) => `<li><span><b>${T("cert" + (i + 1), c[0])}</b> · ${T(i === 3 ? "cert4.by" : "", c[1])}</span></li>`).join("");
  }
  renderCerts();

  /* ---------------- journey: gantt ---------------- */
  const ROWS = [
    { label: "Full Stack Engineer", sub: "internship · Concord", from: 2022.08, to: 2022.33, kind: "internship", dates: "Feb 2022 – May 2022" },
    { label: "Software Testing Engineer", sub: "internship · Concord", from: 2022.42, to: 2022.75, kind: "internship", dates: "Jun 2022 – Sep 2022" },
    { label: "Academic Tutor", sub: "GUC", from: 2024.67, to: 2025.42, kind: "teaching", dates: "Sep 2024 – Jun 2025" },
    { label: "Mentor", sub: "GUC", from: 2026.08, to: 2026.5, kind: "teaching", dates: "Feb 2026 – Jul 2026" },
    { label: "BSc, GUC", sub: "graduated 2026", at: 2026.5, kind: "education", dates: "2026" }
  ];
  const KIND = {
    internship: { color: "#5B9BE0", name: "Internship" },
    teaching: { color: "#E8466E", name: "Teaching" },
    education: { color: "#F2A7B5", name: "Education" }
  };
  const NOW = (() => {
    const d = new Date();
    const start = new Date(d.getFullYear(), 0, 1);
    return d.getFullYear() + (d - start) / 31557600000;
  })();
  const Y0 = 2022, Y1 = Math.max(2027, new Date().getFullYear() + 1);

  let lastGanttW = 0;
  function gantt() {
    const svg = $("#gantt"); clear(svg);
    // the chart fills its column: side labels need room, so a narrow column
    // switches to stacked labels instead of squashing the timeline
    const avail = Math.round((svg.parentElement ? svg.parentElement.getBoundingClientRect().width : 0)) || 760;
    const narrow = avail < 620;
    const rowH = narrow ? 62 : 42;
    const W = narrow ? Math.max(300, avail) : Math.max(430, Math.min(900, avail));
    const H = (narrow ? 34 : 40) + ROWS.length * rowH + 24;
    const kindColor = {
      internship: cssVar("--blue", "#5B9BE0"),
      teaching: cssVar("--cherry-bright", "#E8466E"),
      education: cssVar("--pink", "#F2A7B5")
    };
    const labelW = narrow ? 0 : 168, padR = narrow ? 4 : 16;
    const x = t => labelW + (t - Y0) / (Y1 - Y0) * (W - labelW - padR);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    // year grid
    const g = S("g", { class: "grid" }, svg);
    for (let y = Y0; y <= Y1; y++) {
      if (narrow) {
        // no full grid lines on phones: they would run through the row labels
        S("line", { x1: x(y), x2: x(y), y1: 18, y2: 23 }, g);
      } else {
        S("line", { x1: x(y), x2: x(y), y1: 22, y2: H - 18 }, g);
      }
      if (!narrow || (y - Y0) % 2 === 0) {
        S("text", { x: x(y), y: 14, "text-anchor": narrow ? "start" : "middle" }, svg).textContent = y;
      }
    }
    S("line", { class: "axis", x1: labelW, x2: W - padR, y1: H - 18, y2: H - 18, stroke: cssVar("--line-2", "#4A343C") }, svg);

    ROWS.forEach((r, i) => {
      const y = (narrow ? 26 : 32) + i * rowH;
      const L = T("g" + (i + 1) + ".label", r.label), SB = T("g" + (i + 1) + ".sub", r.sub), DT = T("g" + (i + 1) + ".dates", r.dates);
      const row = S("g", { class: "row", tabindex: 0, "aria-label": `${L}, ${SB}, ${DT}` }, svg);
      row.style.setProperty("--d", (i * 0.13).toFixed(2) + "s");
      if (narrow) {
        S("text", { class: "t-label", x: 0, y: y + 10, "font-size": 12 }, row).textContent = L;
        S("text", { x: 0, y: y + 24, "font-size": 9.5 }, row).textContent = r.at !== undefined ? SB : `${SB} · ${DT}`;
      } else {
        S("text", { class: "t-label", x: 0, y: y + 15 }, row).textContent = L;
        S("text", { x: 0, y: y + 30, "font-size": 10 }, row).textContent = SB;
      }
      const barY = narrow ? y + 32 : y + 4;
      const barH = narrow ? 14 : 17;

      if (r.at !== undefined) { // milestone: graduation year
        const cx = x(r.at), cy = barY + barH / 2;
        const d = S("path", {
          class: "grow", d: `M${cx},${cy - 7} L${cx + 7},${cy} L${cx},${cy + 7} L${cx - 7},${cy} Z`,
          fill: kindColor[r.kind]
        }, row);
        d.style.transformOrigin = "center";
        const t = S("text", { x: cx - 12, y: cy + 4, "font-size": 11, "text-anchor": "end" }, row);
        t.textContent = "2026";
      } else {
        const bx = x(r.from), bw = Math.max(6, x(r.to) - bx);
        const bar = S("rect", {
          class: "grow bar", x: bx, y: barY, width: bw, height: barH, rx: 0,
          fill: kindColor[r.kind], opacity: r.kind === "teaching" ? .95 : .8
        }, row);
        bar.addEventListener("mousemove", ev => showTip(
          `<b>${L}</b><br><span class="tt-k">${DT}</span><br><span class="tt-k">${SB}</span>`, ev.clientX, ev.clientY));
        bar.addEventListener("mouseleave", hideTip);
      }
      row.addEventListener("mousemove", ev => showTip(
        `<b>${L}</b><br><span class="tt-k">${DT}</span><br><span class="tt-k">${SB}</span>`, ev.clientX, ev.clientY));
      row.addEventListener("mouseleave", hideTip);
    });

    // today
    const tg = S("g", { class: "today" }, svg);
    S("line", { x1: x(NOW), x2: x(NOW), y1: 22, y2: H - 18 }, tg);
    S("text", { x: x(NOW) - 4, y: H - 4, "text-anchor": "end", "font-size": narrow ? 9.5 : 10 }, tg).textContent = T("g.today", "today");

    $("#ganttLegend").innerHTML = Object.keys(KIND).map(k =>
      `<li><i style="background:${kindColor[k]}"></i>${T("kind." + k, KIND[k].name)}</li>`).join("");
    lastGanttW = avail;
  }

  /* narrow screens: the skill graph becomes a list, nothing hides off-screen */
  function skillList() {
    const vp = $("#graphViewport");
    if (!vp) return;
    const prev = vp.querySelector(".graphlist");
    if (prev) prev.remove();
    const ul = document.createElement("ul");
    ul.className = "graphlist";
    SKILLS.forEach(s => {
      const li = document.createElement("li");
      const b = document.createElement("b");
      b.textContent = T(s.key, s.name);
      const sp = document.createElement("span");
      sp.className = "mono";
      sp.textContent = s.to.map(id => { const pr = PROJECTS.find(p => p.id === id); return T(pr.key, pr.name); }).join(" · ");
      li.appendChild(b); li.appendChild(sp);
      ul.appendChild(li);
    });
    vp.appendChild(ul);
  }

  /* ---------------- skills to projects graph ---------------- */
  const PROJECTS = [
    { id: "nazra", name: "Nazra", key: "p.nazra" },
    { id: "churn", name: "Customer Churn", key: "p.churn" },
    { id: "risk", name: "Corruption Risk", key: "p.risk" }
  ];
  const SKILLS = [
    { name: "Python", key: "sk.python", to: ["nazra", "churn", "risk"] },
    { name: "pandas", key: "sk.pandas", to: ["nazra", "churn", "risk"] },
    { name: "Machine learning", key: "sk.ml", to: ["churn", "risk"] },
    { name: "Statistics", key: "sk.stats", to: ["churn", "risk"] },
    { name: "Data visualization", key: "sk.viz", to: ["nazra", "churn", "risk"] },
    { name: "LLMs", key: "sk.llm", to: ["nazra", "risk"] },
    { name: "Streamlit", key: "sk.streamlit", to: ["churn", "risk"] },
    { name: "FastAPI", key: "sk.fastapi", to: ["nazra"] }
  ];

  function skillGraph() {
    const svg = $("#skillGraph"); clear(svg);
    const rtl = isRTL();
    const W = 820, nodeH = 34, gap = 10;
    const H = SKILLS.length * (nodeH + gap) - gap + 4;
    const sW = 232, cW = 190;
    /* in arabic the flow reads right to left: skills on the right, projects on the left */
    const sX = rtl ? W - sW : 0, cX = rtl ? 0 : W - cW;
    const sIn = rtl ? sX : sX + sW, cIn = rtl ? cX + cW : cX;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const sy = i => 2 + i * (nodeH + gap);
    const cH = 56, cGap = (H - PROJECTS.length * cH) / (PROJECTS.length - 1);
    const cy = i => i * (cH + cGap);
    const pIndex = Object.fromEntries(PROJECTS.map((p, i) => [p.id, i]));

    const linkG = S("g", {}, svg), nodeG = S("g", {}, svg);
    const links = [];
    SKILLS.forEach((s, i) => s.to.forEach((id, k) => {
      const y1 = sy(i) + nodeH / 2, y2 = cy(pIndex[id]) + cH / 2;
      const midX = (sIn + cIn) / 2;
      const p = S("path", {
        d: `M${sIn},${y1} C${midX},${y1} ${midX},${y2} ${cIn},${y2}`,
        class: "link draw", pathLength: 1
      }, linkG);
      p.style.transitionDelay = (0.1 + i * 0.05 + k * 0.05) + "s";
      links.push({ el: p, s: i, c: id });
    }));

    const nodes = { s: [], c: {} };
    function focus(kind, key) {
      svg.classList.add("has-focus");
      const relS = new Set(), relC = new Set();
      links.forEach(l => {
        const on = kind === "s" ? l.s === key : l.c === key;
        l.el.classList.toggle("on", on);
        if (on) { relS.add(l.s); relC.add(l.c); }
      });
      nodes.s.forEach((n, i) => n.classList.toggle("on", relS.has(i)));
      Object.keys(nodes.c).forEach(id => nodes.c[id].classList.toggle("on", relC.has(id)));
    }
    function blur() {
      svg.classList.remove("has-focus");
      links.forEach(l => l.el.classList.remove("on"));
      nodes.s.concat(Object.keys(nodes.c).map(k => nodes.c[k])).forEach(n => n.classList.remove("on"));
    }
    function wire(g, kind, key) {
      g.addEventListener("mouseenter", () => focus(kind, key));
      g.addEventListener("mouseleave", blur);
      g.addEventListener("focus", () => focus(kind, key));
      g.addEventListener("blur", blur);
      g.addEventListener("click", () => focus(kind, key));
    }

    SKILLS.forEach((s, i) => {
      const g = S("g", {
        class: "node fade", tabindex: 0,
        "aria-label": `${T(s.key, s.name)}: ${T("sk.aria", "used in")} ${s.to.map(id => { const pr = PROJECTS[pIndex[id]]; return T(pr.key, pr.name); }).join(", ")}`
      }, nodeG);
      g.style.transitionDelay = (i * 0.04) + "s";
      S("rect", { x: sX, y: sy(i), width: sW, height: nodeH }, g);
      S("text", { x: rtl ? sX + sW - 14 : sX + 14, y: sy(i) + nodeH / 2 + 5, "text-anchor": rtl ? "end" : "start" }, g).textContent = T(s.key, s.name);
      S("rect", { x: rtl ? sX + 9 : sX + sW - 9, y: sy(i) + nodeH / 2 - 3, width: 6, height: 6, fill: "#E8466E" }, g);
      nodes.s.push(g); wire(g, "s", i);
    });
    PROJECTS.forEach((c, i) => {
      const g = S("g", { class: "node ctx fade", tabindex: 0, "aria-label": T(c.key, c.name) }, nodeG);
      g.style.transitionDelay = (0.3 + i * 0.08) + "s";
      S("rect", { x: cX, y: cy(i), width: cW, height: cH }, g);
      S("text", { x: rtl ? cX + cW - 16 : cX + 16, y: cy(i) + cH / 2 + 5, "text-anchor": rtl ? "end" : "start" }, g).textContent = T(c.key, c.name);
      S("rect", { x: rtl ? cX + cW - 3 : cX - 5, y: cy(i) + cH / 2 - 4, width: 8, height: 8, fill: "#E8466E" }, g);
      nodes.c[c.id] = g; wire(g, "c", c.id);
    });
    svg.addEventListener("mouseleave", blur);
  }

  /* drag to scroll inside the graph box (mouse only; touch scrolls natively) */
  (function dragScroll() {
    const vp = $("#graphViewport");
    if (!vp) return;
    let down = false, startX = 0, startLeft = 0, moved = 0;
    vp.addEventListener("pointerdown", e => {
      if (e.pointerType === "touch") return;
      down = true; moved = 0; startX = e.clientX; startLeft = vp.scrollLeft;
      vp.classList.add("is-dragging");
      try { vp.setPointerCapture(e.pointerId); } catch (err) { /* synthetic or stale pointer */ }
    });
    vp.addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      vp.scrollLeft = startLeft - dx;
      if (moved > 4) e.preventDefault();
    });
    const end = () => { down = false; vp.classList.remove("is-dragging"); };
    vp.addEventListener("pointerup", end);
    vp.addEventListener("pointercancel", end);
    vp.addEventListener("pointerleave", end);
    // a drag should not also count as a click on a node
    vp.addEventListener("click", e => { if (moved > 6) { e.stopPropagation(); e.preventDefault(); } }, true);
    // the hint disappears once the visitor has scrolled it
    const hint = $("#dragHint");
    vp.addEventListener("scroll", () => {
      if (vp.scrollLeft > 8 && hint) hint.style.opacity = ".35";
    }, { passive: true });
  })();

  /* ---------------- decorative pixel bars in project cards ---------------- */
  function pixelBars(id, seed) {
    const svg = document.getElementById(id);
    if (!svg) return;
    clear(svg);
    const hot = cssVar("--cherry-bright", "#E8466E"), base = cssVar("--cherry", "#B3143C");
    const n = 12, bw = 320 / n;
    for (let i = 0; i < n; i++) {
      const v = Math.abs(Math.sin((i + 1) * seed)) * 0.75 + 0.12;
      const blocks = Math.max(1, Math.round(v * 8));
      for (let k = 0; k < blocks; k++) {
        const rect = S("rect", {
          class: "grow-y",
          x: i * bw + 5, y: 112 - (k + 1) * 11, width: bw - 10, height: 9,
          fill: k === blocks - 1 ? hot : base,
          opacity: k === blocks - 1 ? 1 : 0.3 + k * 0.06
        }, svg);
        rect.style.setProperty("--d", (i * 0.045 + (blocks - k) * 0.03).toFixed(3) + "s");
      }
    }
    S("line", { x1: 0, x2: 320, y1: 113, y2: 113, stroke: cssVar("--line-2", "#4A343C") }, svg);
  }

  /* ---------------- hero canvas: scatter + OLS fit ---------------- */
  const canvas = $("#heroCanvas");
  const ctx = canvas.getContext("2d");
  let pts = [], fit = { slope: 0, r: 0, r2: 0 }, t0 = 0, raf = 0, dpr = 1;

  function seed() {
    pts = [];
    const n = 190;
    const slope = 0.35 + Math.random() * 0.9;
    for (let i = 0; i < n; i++) {
      const x = Math.random();
      const noise = (Math.random() + Math.random() + Math.random() - 1.5) * 0.42;
      const y = Math.min(0.97, Math.max(0.03, 0.5 + (x - 0.5) * slope + noise * 0.55));
      pts.push({ x, y, s: 1 + Math.round(Math.random() * 2), d: Math.random() * 0.6 });
    }
    // ordinary least squares on the plotted values
    const mx = pts.reduce((a, p) => a + p.x, 0) / n;
    const my = pts.reduce((a, p) => a + p.y, 0) / n;
    let sxy = 0, sxx = 0, syy = 0;
    pts.forEach(p => { sxy += (p.x - mx) * (p.y - my); sxx += (p.x - mx) ** 2; syy += (p.y - my) ** 2; });
    fit.slope = sxy / sxx;
    fit.r = sxy / Math.sqrt(sxx * syy);
    fit.r2 = fit.r * fit.r;
    $("#roN").textContent = n;
    $("#roSlope").textContent = (fit.slope * 100).toFixed(2);
    $("#roR").textContent = fit.r.toFixed(3);
    $("#roR2").textContent = fit.r2.toFixed(3);
    t0 = performance.now();
    draw();
    if (!reduced) {
      cancelAnimationFrame(raf);
      (function loop() {
        draw();
        if (performance.now() - t0 < 900) raf = requestAnimationFrame(loop);
      })();
    }
  }

  function sizeCanvas() {
    dpr = Math.min(2, devicePixelRatio || 1);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    draw();
  }

  function draw() {
    if (!canvas.width) return;
    const w = canvas.width / dpr, h = canvas.height / dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const progress = reduced ? 1 : Math.min(1, (performance.now() - t0) / 900);

    // plot colours come from CSS so a palette swap carries through to the canvas
    const cs = getComputedStyle(document.documentElement);
    const cv = n => cs.getPropertyValue(n).trim();
    const col = {
      dot: cv("--plot-dot") || "rgba(201,184,188,.85)",
      off: cv("--plot-dot-off") || "rgba(143,123,129,.6)",
      line: cv("--plot-line") || "#E8466E",
      mark: cv("--plot-mark") || "#F2A7B5",
      tick: cv("--plot-tick") || "rgba(74,52,60,.75)"
    };

    // plot area: right half on desktop, top strip on phones (the copy sits below)
    const narrow = w < 860;
    /* the plot sits on the far side of the copy, so it flips with the text direction */
    const padX = narrow ? w * 0.12 : (isRTL() ? w * 0.08 : w * 0.48);
    const padY = narrow ? h * 0.075 : h * 0.12;
    const pw = w - padX - w * (narrow ? 0.08 : 0.08);
    const ph = narrow ? h * 0.15 : h - padY * 2;
    const px = v => padX + v * pw;
    const py = v => padY + (1 - v) * ph;

    // points, pixel squares, revealed in order
    pts.forEach(p => {
      if (p.d > progress) return;
      const on = Math.abs(p.x - 0.5) < 0.5 && Math.abs(p.y - 0.5) < 0.5;
      ctx.fillStyle = on ? col.dot : col.off;
      const s = p.s;
      ctx.fillRect(Math.round(px(p.x)), Math.round(py(p.y)), s, s);
    });

    // fitted line
    const b = fit.slope, c = 0.5 - b * 0.5;
    const yAt = x => Math.min(0.99, Math.max(0.01, c + b * x));
    const drawP = Math.min(1, Math.max(0, (progress - 0.35) / 0.65));
    if (drawP > 0) {
      ctx.strokeStyle = col.line;
      ctx.lineWidth = 2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(px(0), py(yAt(0)));
      ctx.lineTo(px(drawP), py(yAt(drawP)));
      ctx.stroke();
      ctx.setLineDash([]);
      // corner marks at both ends, pixel style
      const marks = [[0, yAt(0)], [1, yAt(1)]];
      marks.forEach(m => {
        const x = Math.round(px(m[0])), y = Math.round(py(m[1]));
        ctx.fillStyle = col.mark;
        ctx.fillRect(x - 5, y - 1, 3, 3);
        ctx.fillRect(x + 2, y - 1, 3, 3);
        ctx.fillRect(x - 1, y - 5, 3, 3);
        ctx.fillRect(x - 1, y + 2, 3, 3);
      });
    }

    // axis ticks, faint
    ctx.fillStyle = col.tick;
    for (let i = 0; i <= 4; i++) {
      ctx.fillRect(px(0), Math.round(py(i / 4)), 4, 1);
      ctx.fillRect(Math.round(px(i / 4)), py(0), 1, 4);
    }
  }

  canvas.addEventListener("click", seed);
  addEventListener("resize", () => { sizeCanvas(); }, { passive: true });

  /* ---------------- boot ---------------- */
  gantt();
  skillGraph();
  skillList();
  let wasNarrow = innerWidth < 640;
  addEventListener("resize", () => {
    const now = innerWidth < 640;
    if (now !== wasNarrow) { wasNarrow = now; gantt(); return; }
    const wrap = $("#ganttWrap");
    const w = wrap ? Math.round(wrap.getBoundingClientRect().width) : 0;
    if (w && Math.abs(w - lastGanttW) > 24) gantt();
  }, { passive: true });
  pixelBars("projSpark", 1.7);
  pixelBars("churnSpark", 2.9);
  pixelBars("riskSpark", 4.3);
  /* the language switch re-runs everything that builds its own text */
  window.__rerenderI18n = function () {
    renderLangs(); renderXP(); renderCerts();
    gantt(); skillGraph(); skillList();
    draw();
  };
  observeReveals();
  sizeCanvas();
  seed();
  window.addEventListener("load", sizeCanvas);
})();
