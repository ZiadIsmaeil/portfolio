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

  /* ---------------- reveal on scroll ---------------- */
  const revealIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      revealIO.unobserve(e.target);
      setTimeout(() => e.target.classList.add("settled"), 2600);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  function observeReveals() { $$(".reveal:not(.in)").forEach(el => revealIO.observe(el)); }

  /* ---------------- counters ---------------- */
  const counterIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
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
    { name: "Arabic", level: "native", dots: 6 },
    { name: "English", level: "full professional", dots: 5 },
    { name: "German", level: "limited working", dots: 3 }
  ];
  $("#cefr").innerHTML = LANGS.map(c => `
    <li><span>${c.name}</span>
      <span class="cefr__dots" aria-hidden="true">${Array.from({ length: 6 }, (_, i) =>
        `<i class="${i < c.dots ? "on" : ""}" style="transition-delay:${0.2 + i * 0.07}s"></i>`).join("")}</span>
      <span class="cefr__lvl">${c.level}</span></li>`).join("");

  /* ---------------- experience cards ---------------- */
  const XP = [
    {
      dates: "Feb 2026 – Jul 2026", current: true,
      role: "Mentor", org: "The German University in Cairo (GUC)", place: "Cairo · hybrid",
      bullets: [
        "Mentored bachelor's projects in AI and machine learning for fraud and anomaly detection in financial data, covering preprocessing, feature engineering, model development and evaluation.",
        "Guided students on handling imbalanced datasets, feature selection and model evaluation using precision, recall, F1-score, ROC-AUC and PR-AUC.",
        "Coached students on interpreting model output as fraud-risk insight and on presenting AI and ML findings clearly."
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
      dates: "Feb 2022 – Sep 2022",
      role: "Engineering internships", org: "Concord For Engineering & Contracting", place: "Cairo",
      bullets: [
        "Full Stack Engineer (Feb 2022 – May 2022).",
        "Software Testing Engineer (Jun 2022 – Sep 2022)."
      ],
      tags: ["Full stack", "Software testing"]
    }
  ];
  $("#xpList").innerHTML = XP.map(x => `
    <article class="xp__card reveal">
      <span class="xp__dates">${x.current ? '<span class="pulse"></span>' : ""}${x.dates}</span>
      <h3>${x.role}</h3>
      <div class="xp__org">${x.org} · ${x.place}</div>
      <ul class="bul">${x.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
      <ul class="chips chips--sm mono">${x.tags.map(t => `<li>${t}</li>`).join("")}</ul>
    </article>`).join("");
  observeReveals();

  /* ---------------- certifications ---------------- */
  const CERTS = [
    ["The Data Science Course: Complete Data Science Bootcamp", "Udemy"],
    ["The AI Agents Bootcamp", "Udemy"],
    ["PMP Certification Training Course", "Project Management Institute"],
    ["PMP exam candidate", "PMI application accepted"]
  ];
  $("#certList").innerHTML = CERTS.map(c => `<li><span><b>${c[0]}</b> · ${c[1]}</span></li>`).join("");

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
  const NOW = 2026.99;

  function gantt() {
    const svg = $("#gantt"); clear(svg);
    const W = 760, H = 40 + ROWS.length * 42 + 26;
    const labelW = 168, padR = 16;
    const x = t => labelW + (t - 2022) / (2027 - 2022) * (W - labelW - padR);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    // year grid
    const g = S("g", { class: "grid" }, svg);
    for (let y = 2022; y <= 2027; y++) {
      S("line", { x1: x(y), x2: x(y), y1: 22, y2: H - 20 }, g);
      S("text", { x: x(y), y: 14, "text-anchor": "middle" }, svg).textContent = y;
    }
    S("line", { class: "axis", x1: labelW, x2: W - padR, y1: H - 20, y2: H - 20, stroke: "#4A343C" }, svg);

    ROWS.forEach((r, i) => {
      const y = 32 + i * 42;
      const row = S("g", { class: "row", tabindex: 0, "aria-label": `${r.label}, ${r.sub}, ${r.dates}` }, svg);
      S("text", { class: "t-label", x: 0, y: y + 15 }, row).textContent = r.label;
      S("text", { x: 0, y: y + 30, "font-size": 10 }, row).textContent = r.sub;

      if (r.at !== undefined) { // milestone: graduation year
        const cx = x(r.at), cy = y + 12;
        const d = S("path", {
          class: "grow", d: `M${cx},${cy - 8} L${cx + 8},${cy} L${cx},${cy + 8} L${cx - 8},${cy} Z`,
          fill: KIND[r.kind].color
        }, row);
        d.style.transformOrigin = "center";
        const t = S("text", { x: cx + 14, y: cy + 4, "font-size": 11 }, row);
        t.textContent = "2026";
      } else {
        const bx = x(r.from), bw = Math.max(6, x(r.to) - bx);
        const bar = S("rect", {
          class: "grow bar", x: bx, y: y + 4, width: bw, height: 17, rx: 0,
          fill: KIND[r.kind].color, opacity: r.kind === "teaching" ? .95 : .8
        }, row);
        bar.addEventListener("mousemove", ev => showTip(
          `<b>${r.label}</b><br><span class="tt-k">${r.dates}</span><br><span class="tt-k">${r.sub}</span>`, ev.clientX, ev.clientY));
        bar.addEventListener("mouseleave", hideTip);
      }
      row.addEventListener("mousemove", ev => showTip(
        `<b>${r.label}</b><br><span class="tt-k">${r.dates}</span><br><span class="tt-k">${r.sub}</span>`, ev.clientX, ev.clientY));
      row.addEventListener("mouseleave", hideTip);
    });

    // today
    const tg = S("g", { class: "today" }, svg);
    S("line", { x1: x(NOW), x2: x(NOW), y1: 22, y2: H - 20 }, tg);
    S("text", { x: x(NOW) - 4, y: H - 4, "text-anchor": "end", "font-size": 10 }, tg).textContent = "today";

    $("#ganttLegend").innerHTML = Object.keys(KIND).map(k =>
      `<li><i style="background:${KIND[k].color}"></i>${KIND[k].name}</li>`).join("");
  }

  /* ---------------- skills to projects graph ---------------- */
  const PROJECTS = [
    { id: "nazra", name: "Nazra" },
    { id: "churn", name: "Customer Churn" },
    { id: "risk", name: "Procurement Risk" }
  ];
  const SKILLS = [
    { name: "Python", to: ["nazra", "churn", "risk"] },
    { name: "pandas", to: ["nazra", "churn", "risk"] },
    { name: "Machine learning", to: ["churn", "risk"] },
    { name: "Statistics", to: ["churn", "risk"] },
    { name: "Data visualization", to: ["nazra", "churn", "risk"] },
    { name: "LLMs", to: ["nazra", "risk"] },
    { name: "Streamlit", to: ["churn", "risk"] },
    { name: "FastAPI", to: ["nazra"] }
  ];

  function skillGraph() {
    const svg = $("#skillGraph"); clear(svg);
    const W = 820, nodeH = 34, gap = 10;
    const H = SKILLS.length * (nodeH + gap) - gap + 4;
    const sW = 232, cW = 190, cX = W - cW;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);

    const sy = i => 2 + i * (nodeH + gap);
    const cH = 56, cGap = (H - PROJECTS.length * cH) / (PROJECTS.length - 1);
    const cy = i => i * (cH + cGap);
    const pIndex = Object.fromEntries(PROJECTS.map((p, i) => [p.id, i]));

    const linkG = S("g", {}, svg), nodeG = S("g", {}, svg);
    const links = [];
    SKILLS.forEach((s, i) => s.to.forEach((id, k) => {
      const y1 = sy(i) + nodeH / 2, y2 = cy(pIndex[id]) + cH / 2;
      const midX = sW + (cX - sW) / 2;
      const p = S("path", {
        d: `M${sW},${y1} C${midX},${y1} ${midX},${y2} ${cX},${y2}`,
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
        "aria-label": `${s.name}: used in ${s.to.map(id => PROJECTS[pIndex[id]].name).join(", ")}`
      }, nodeG);
      g.style.transitionDelay = (i * 0.04) + "s";
      S("rect", { x: 0, y: sy(i), width: sW, height: nodeH }, g);
      S("text", { x: 14, y: sy(i) + nodeH / 2 + 5 }, g).textContent = s.name;
      S("rect", { x: sW - 9, y: sy(i) + nodeH / 2 - 3, width: 6, height: 6, fill: "#E8466E" }, g);
      nodes.s.push(g); wire(g, "s", i);
    });
    PROJECTS.forEach((c, i) => {
      const g = S("g", { class: "node ctx fade", tabindex: 0, "aria-label": c.name }, nodeG);
      g.style.transitionDelay = (0.3 + i * 0.08) + "s";
      S("rect", { x: cX, y: cy(i), width: cW, height: cH }, g);
      S("text", { x: cX + 16, y: cy(i) + cH / 2 + 5 }, g).textContent = c.name;
      S("rect", { x: cX - 5, y: cy(i) + cH / 2 - 4, width: 8, height: 8, fill: "#E8466E" }, g);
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

  /* toolkit chips */
  const TOOLKIT = [
    "SQL · PostgreSQL, MySQL, BigQuery", "Power BI", "Tableau", "Looker", "Excel · PivotTables, Power Query",
    "dbt", "Airflow", "Snowflake", "Git", "scikit-learn", "XGBoost", "SHAP", "statsmodels",
    "A/B testing", "Regression analysis", "Cohort analysis", "Forecasting", "KPI design", "Google Analytics", "Jira"
  ];
  $("#toolkit").innerHTML = TOOLKIT.map(t => `<li>${t}</li>`).join("");

  /* ---------------- decorative pixel bars in project cards ---------------- */
  function pixelBars(id, seed) {
    const svg = document.getElementById(id);
    if (!svg) return;
    clear(svg);
    const n = 12, bw = 320 / n;
    for (let i = 0; i < n; i++) {
      const v = Math.abs(Math.sin((i + 1) * seed)) * 0.75 + 0.12;
      const blocks = Math.max(1, Math.round(v * 8));
      for (let k = 0; k < blocks; k++) {
        S("rect", {
          x: i * bw + 5, y: 112 - (k + 1) * 11, width: bw - 10, height: 9,
          fill: k === blocks - 1 ? "#E8466E" : "#B3143C",
          opacity: k === blocks - 1 ? 1 : 0.3 + k * 0.06
        }, svg);
      }
    }
    S("line", { x1: 0, x2: 320, y1: 113, y2: 113, stroke: "#4A343C" }, svg);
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

    // plot area: right half on desktop, top strip on phones (the copy sits below)
    const narrow = w < 860;
    const padX = narrow ? w * 0.12 : w * 0.48;
    const padY = narrow ? h * 0.075 : h * 0.12;
    const pw = w - padX - w * (narrow ? 0.08 : 0.08);
    const ph = narrow ? h * 0.15 : h - padY * 2;
    const px = v => padX + v * pw;
    const py = v => padY + (1 - v) * ph;

    // points, pixel squares, revealed in order
    pts.forEach(p => {
      if (p.d > progress) return;
      const on = Math.abs(p.x - 0.5) < 0.5 && Math.abs(p.y - 0.5) < 0.5;
      ctx.fillStyle = on ? "rgba(201,184,188,.85)" : "rgba(143,123,129,.6)";
      const s = p.s;
      ctx.fillRect(Math.round(px(p.x)), Math.round(py(p.y)), s, s);
    });

    // fitted line
    const b = fit.slope, c = 0.5 - b * 0.5;
    const yAt = x => Math.min(0.99, Math.max(0.01, c + b * x));
    const drawP = Math.min(1, Math.max(0, (progress - 0.35) / 0.65));
    if (drawP > 0) {
      ctx.strokeStyle = "#E8466E";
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
        ctx.fillStyle = "#F2A7B5";
        ctx.fillRect(x - 5, y - 1, 3, 3);
        ctx.fillRect(x + 2, y - 1, 3, 3);
        ctx.fillRect(x - 1, y - 5, 3, 3);
        ctx.fillRect(x - 1, y + 2, 3, 3);
      });
    }

    // axis ticks, faint
    ctx.fillStyle = "rgba(74,52,60,.75)";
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
  pixelBars("projSpark", 1.7);
  pixelBars("churnSpark", 2.9);
  pixelBars("riskSpark", 4.3);
  observeReveals();
  sizeCanvas();
  seed();
  window.addEventListener("load", sizeCanvas);
})();
