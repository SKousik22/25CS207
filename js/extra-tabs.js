/* ============ Lab programs · Question papers · Cheat sheet (no need to edit) ============ */

const TECH_COLORS = {
  "Divide & Conquer": "var(--accent)",
  "Greedy": "var(--neon)",
  "Dynamic Programming": "var(--t-slides)",
  "DP": "var(--t-slides)",
  "Backtracking": "var(--t-video)",
  "Branch & Bound": "var(--hot)",
  "Disjoint sets": "var(--t-reading)",
  "Brute force": "var(--muted)"
};
let labFilter = "all", qpFilter = "all";
let driveLabs = null, drivePapers = null;   // filled by init() when CONFIG.scriptUrl is set

const unitLabel = u => `${u} ${(typeof UNIT_NAMES !== "undefined" && UNIT_NAMES[u]) || ""}`.trim();
const fileName = f => String(f.name || f.title || "").trim();

/* The 13 programs are fixed by the syllabus, so Drive only fills in the code links:
   a file named "01 - Quick sort.c" becomes the link for program 01. */
function labList() {
  const base = (typeof LAB_PROGRAMS !== "undefined" ? LAB_PROGRAMS : []).map(l => ({ ...l }));
  (driveLabs || []).forEach(f => {
    const m = fileName(f).match(/^(\d{1,2})\b/);
    if (!m) return;
    const prog = base.find(l => l.no === +m[1]);
    if (prog && f.url) prog.url = f.url;
  });
  return base;
}

/* Question papers in Drive replace the list in papers.js.
   Units are taken from the exam name, which follows the usual pattern. */
function paperList() {
  if (!drivePapers || !drivePapers.length) return typeof QPAPERS !== "undefined" ? QPAPERS : [];
  const unitsFor = exam =>
    /mid[\s-]*1/i.test(exam) ? ["1.1", "1.2"] :
    /mid[\s-]*2/i.test(exam) ? ["2.1", "2.2", "2.3"] :
                               ["1.1", "1.2", "2.1", "2.2", "2.3"];
  return drivePapers.flatMap(y => (y.items || []).map(f => {
    const exam = fileName(f).replace(/\.[a-z0-9]+$/i, "");
    return { year: y.year, exam, units: unitsFor(exam), url: f.url || "#" };
  }));
}

/* ---------------------------------- Lab programs ---------------------------------- */
function renderLabs() {
  const labs = labList();
  const host = document.getElementById("labList");
  if (!host) return;

  const done = labs.filter(l => l.url && l.url !== "#").length;
  const techs = [...new Set(labs.map(l => l.technique))];
  const st = (v, l) => `<div class="tr-stat"><strong>${v}</strong><span>${l}</span></div>`;
  document.getElementById("labStats").innerHTML =
    st(labs.length, "programs") + st(techs.length, "techniques") +
    st(`${done}<small> / ${labs.length}</small>`, "code posted");

  const units = [...new Set(labs.map(l => l.unit))].sort();
  document.getElementById("labChips").innerHTML =
    `<button class="chip" data-unit="all" aria-pressed="${labFilter === "all"}">All</button>` +
    units.map(u => `<button class="chip" data-unit="${esc(u)}" aria-pressed="${labFilter === u}"
      style="--c:var(--accent)">Unit ${esc(unitLabel(u))}</button>`).join("");

  const shown = labs.filter(l => labFilter === "all" || l.unit === labFilter);
  if (!shown.length) { host.innerHTML = `<p class="empty">No programs for that unit.</p>`; return; }

  host.innerHTML = `<div class="lab-grid">` + shown.map(l => {
    const placeholder = !l.url || l.url === "#";
    const c = TECH_COLORS[l.technique] || "var(--accent)";
    const open = placeholder
      ? `<span class="btn off" title="Code not posted yet">Soon</span>`
      : `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">Open code<span aria-hidden="true"> ↗</span></a>`;
    const inp = l.input
      ? `<a class="btn ghost" href="${esc(l.input)}" target="_blank" rel="noopener" title="Sample input">Input</a>` : "";
    return `<article class="lab-card" style="--c:${c}">
      <div class="lab-top">
        <span class="lab-no">${String(l.no).padStart(2, "0")}</span>
        <span class="tag" style="--c:${c}">${esc(l.technique)}</span>
      </div>
      <h3 class="lab-title">${esc(l.title)}</h3>
      <p class="lab-brief">${esc(l.brief || "")}</p>
      <div class="lab-foot">
        <span class="lab-unit">Unit ${esc(l.unit)}</span>
        <span class="lab-acts">${open}${inp}</span>
      </div>
    </article>`;
  }).join("") + `</div>`;
}

/* --------------------------------- Question papers -------------------------------- */
function renderPapers() {
  const papers = paperList();
  const host = document.getElementById("qpList");
  if (!host) return;

  const years = [...new Set(papers.map(p => p.year))].sort().reverse();
  const live = papers.filter(p => p.url && p.url !== "#").length;
  const st = (v, l) => `<div class="tr-stat"><strong>${v}</strong><span>${l}</span></div>`;
  document.getElementById("qpStats").innerHTML =
    st(papers.length, "papers") + st(years.length, "years") +
    st(`${live}<small> / ${papers.length}</small>`, "uploaded");

  const units = [...new Set(papers.flatMap(p => p.units || []))].sort();
  document.getElementById("qpChips").innerHTML =
    `<button class="chip" data-unit="all" aria-pressed="${qpFilter === "all"}">All units</button>` +
    units.map(u => `<button class="chip" data-unit="${esc(u)}" aria-pressed="${qpFilter === u}"
      style="--c:var(--hot)">${esc(unitLabel(u))}</button>`).join("");

  const shown = papers.filter(p => qpFilter === "all" || (p.units || []).includes(qpFilter));
  if (!shown.length) { host.innerHTML = `<p class="empty">No papers cover that unit yet.</p>`; return; }

  host.innerHTML = years.map(y => {
    const inYear = shown.filter(p => p.year === y);
    if (!inYear.length) return "";
    return `<section class="qp-year">
      <h3 class="qp-y"><span>${esc(y)}</span><small>${inYear.length} paper${inYear.length === 1 ? "" : "s"}</small></h3>
      <div class="qp-rows">${inYear.map(p => {
        const placeholder = !p.url || p.url === "#";
        const open = placeholder
          ? `<span class="btn off" title="Not uploaded yet">Soon</span>`
          : `<a class="btn" href="${esc(p.url)}" target="_blank" rel="noopener">Open<span aria-hidden="true"> ↗</span></a>`;
        return `<article class="qp-row">
          <span class="qp-exam">${esc(p.exam)}</span>
          <span class="qp-units">${(p.units || []).map(u =>
            `<span class="ubadge" title="${esc(unitLabel(u))}">${esc(u)}</span>`).join("")}</span>
          <span class="qp-note muted">${esc(p.note || "")}</span>
          <span class="qp-act">${open}</span>
        </article>`;
      }).join("")}</div>
    </section>`;
  }).join("");
}

/* ----------------------------------- Cheat sheet ---------------------------------- */
function renderCheat() {
  const host = document.getElementById("csList");
  if (!host || typeof CHEAT_GROUPS === "undefined") return;

  const total = CHEAT_GROUPS.reduce((s, g) => s + g.rows.length, 0);
  const st = (v, l) => `<div class="tr-stat"><strong>${v}</strong><span>${l}</span></div>`;
  document.getElementById("csStats").innerHTML =
    st(total, "algorithms") + st(CHEAT_GROUPS.length, "groups") + st(MASTER_EXAMPLES.length, "worked recurrences");

  const tables = CHEAT_GROUPS.map(g => `
    <table class="unit cs-table">
      <caption><div class="cap">
        <span class="unit-no">Unit ${esc(g.unit)}</span>
        <span class="unit-title">${esc(g.title)}</span>
      </div></caption>
      <colgroup><col><col class="cs-w-tech"><col class="cs-w-c"><col class="cs-w-c"><col class="cs-w-c"><col class="cs-w-c"></colgroup>
      <thead><tr>
        <th scope="col">Algorithm</th><th scope="col">Technique</th>
        <th scope="col">Best</th><th scope="col">Average</th><th scope="col">Worst</th><th scope="col">Space</th>
      </tr></thead>
      <tbody>${g.rows.map(r => `<tr style="--c:${TECH_COLORS[r.tech] || "var(--accent)"}">
        <td class="cs-name"><b>${esc(r.name)}</b>${r.note ? `<small>${esc(r.note)}</small>` : ""}</td>
        <td class="cs-tech">${esc(r.tech)}</td>
        <td class="mono cs-c">${esc(r.best)}</td>
        <td class="mono cs-c">${esc(r.avg)}</td>
        <td class="mono cs-c worst">${esc(r.worst)}</td>
        <td class="mono cs-c">${esc(r.space)}</td>
      </tr>`).join("")}</tbody>
    </table>`).join("");

  const master = `
    <div class="tr-card cs-card">
      <h3 class="cs-h">Master theorem</h3>
      <p class="cs-sub mono">T(n) = a·T(n/b) + f(n)&nbsp;&nbsp;with a ≥ 1, b &gt; 1</p>
      <div class="cs-cases">${MASTER_CASES.map(c => `<div class="cs-case">
        <span class="cs-case-l">${esc(c.label)}</span>
        <span class="mono cs-when">${esc(c.when)}</span>
        <span class="mono cs-then">${esc(c.then)}</span>
      </div>`).join("")}</div>
      <table class="cs-mini">
        <thead><tr><th scope="col">Recurrence</th><th scope="col">Solution</th><th scope="col">Where you see it</th></tr></thead>
        <tbody>${MASTER_EXAMPLES.map(e => `<tr>
          <td class="mono">${esc(e.rec)}</td><td class="mono cs-res">${esc(e.res)}</td><td class="muted">${esc(e.note)}</td>
        </tr>`).join("")}</tbody>
      </table>
    </div>`;

  const notation = `
    <div class="tr-card cs-card">
      <h3 class="cs-h">Asymptotic notation</h3>
      <table class="cs-mini">
        <thead><tr><th scope="col">Symbol</th><th scope="col">Name</th><th scope="col">Meaning</th><th scope="col">Used for</th></tr></thead>
        <tbody>${NOTATIONS.map(n => `<tr>
          <td class="mono cs-sym">${esc(n.sym)}</td><td><b>${esc(n.name)}</b></td>
          <td class="muted">${esc(n.mean)}</td><td class="muted">${esc(n.use)}</td>
        </tr>`).join("")}</tbody>
      </table>
      <h4 class="cs-h4">Growth rates, slowest to fastest</h4>
      <div class="cs-growth">${GROWTH.map((g, i) =>
        `<span class="cs-g mono" style="--p:${i / (GROWTH.length - 1)}">${esc(g)}</span>`).join(
        `<span class="cs-lt" aria-hidden="true">&lt;</span>`)}</div>
    </div>`;

  host.innerHTML = notation + master + tables;
}

/* ------------------------------------ Events ------------------------------------- */
document.getElementById("labChips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  labFilter = b.dataset.unit; renderLabs();
});
document.getElementById("qpChips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  qpFilter = b.dataset.unit; renderPapers();
});
