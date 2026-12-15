/* ===================== Coding exercises tab (no need to edit) ===================== */
const PLATFORM_COLORS = {
  LeetCode: "#d9860a", Codeforces: "#1f78c1", GeeksforGeeks: "#2f8d46", HackerRank: "#169c46",
  CodeChef: "#7b5a43", HackerEarth: "#3a4a8a", SPOJ: "#3d6fb6", AtCoder: "#5a5a5a", CSES: "#5a5a8a",
  InterviewBit: "#2f7de1", Code360: "#e0661b"
};
let exFilter = "all", exNewest = true;

const exKey = it => it.type === "practice" ? "p:" + (it.meta[0] || "Problem") : "t:" + it.type;
const exLabel = key => key.startsWith("p:") ? key.slice(2) : key === "t:code" ? "Code" : TYPES[key.slice(2)].label;
const todayIso = () => { const d = new Date(); return isoDate(d.getFullYear(), d.getMonth() + 1, d.getDate()); };

function exTag(it) {
  if (it.type !== "practice") return `<span class="tag" style="--c:var(--t-${it.type})">${ico(it.type)}${TYPES[it.type].label}</span>`;
  const name = it.meta[0] || "Problem";
  return `<span class="tag ptag" style="--c:${PLATFORM_COLORS[name] || "var(--t-practice)"}">${ico("practice")}${esc(name)}</span>`;
}

function exRow(it) {
  const placeholder = !it.url || it.url === "#";
  const href = placeholder ? "" : ` href="${esc(it.url)}" target="_blank" rel="noopener"`;
  const title = placeholder ? `<span class="t">${esc(it.title)}</span>` : `<a class="t"${href}>${esc(it.title)}</a>`;
  const open = placeholder ? `<span class="btn off" title="Link not added yet">Soon</span>`
             : `<a class="btn"${href}>${it.type === "practice" ? "Solve" : "Open"}<span aria-hidden="true"> ↗</span></a>`;
  const dl = it.download ? `<a class="btn ghost" href="${esc(it.download)}" title="Download" aria-label="Download ${esc(it.title)}">⤓</a>` : "";
  const details = it.type === "practice" ? metaCell({ meta: [], note: it.note }) : metaCell(it);
  return `<tr style="--c:var(--t-${it.type})">
    <td class="c-type">${exTag(it)}</td><td class="c-title">${title}</td>
    <td class="c-meta">${details}</td><td class="c-act">${open}${dl}</td></tr>`;
}

function fmtSessionDate(iso) {
  const d = new Date(iso + "T00:00:00");
  return isNaN(d) ? null : {
    day: d.getDate(), mon: d.toLocaleDateString(undefined, { month: "short" }).toUpperCase(),
    long: d.toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short", year: "numeric" })
  };
}

function renderExercises() {
  const all = sessions.flatMap(s => s.items);
  const probs = all.filter(i => i.type === "practice").length, codes = all.filter(i => i.type === "code").length;
  const plats = new Set(all.filter(i => i.type === "practice").map(i => i.meta[0]).filter(Boolean));
  const st = (v, l) => `<div class="tr-stat"><strong>${v}</strong><span>${l}</span></div>`;
  document.getElementById("exStats").innerHTML =
    st(sessions.length, "class sessions") + st(probs, "practice problems") + st(codes, "code files") +
    (plats.size ? st(plats.size, plats.size === 1 ? "platform" : "platforms") : "");
  document.getElementById("exStats").style.gridTemplateColumns = `repeat(${plats.size ? 4 : 3}, 1fr)`;

  const keys = [...new Set(all.map(exKey))].sort((a, b) => (a[0] === b[0] ? 0 : a[0] === "p" ? -1 : 1));
  document.getElementById("exChips").innerHTML =
    `<button class="chip" data-k="all" aria-pressed="${exFilter === "all"}">All</button>` +
    keys.map(k => {
      const c = k.startsWith("p:") ? (PLATFORM_COLORS[k.slice(2)] || "var(--t-practice)") : `var(--t-${k.slice(2)})`;
      return `<button class="chip" data-k="${esc(k)}" aria-pressed="${exFilter === k}" style="--c:${c}">${ico(k.startsWith("p:") ? "practice" : k.slice(2))}${esc(exLabel(k))}</button>`;
    }).join("");
  renderSessions();
}

function renderSessions() {
  const q = document.getElementById("exSearch").value.trim().toLowerCase();
  const filtering = q || exFilter !== "all";
  const today = todayIso();
  const list = exNewest ? [...sessions].reverse() : sessions;
  let html = "", shown = 0;
  for (const s of list) {
    const items = s.items.filter(it => (exFilter === "all" || exKey(it) === exFilter) &&
      (!q || `${it.title} ${it.meta.join(" ")} ${it.note} ${s.title}`.toLowerCase().includes(q)));
    if (filtering && !items.length) continue;
    const d = s.date ? fmtSessionDate(s.date) : null;
    const np = items.filter(i => i.type === "practice").length, nc = items.filter(i => i.type === "code").length;
    const open = filtering || shown < 4;
    shown++;
    html += `<section class="module session" id="session-${esc(s.no)}">
      <details${open ? " open" : ""}>
        <summary class="mod-head">
          <span class="mod-num ses-date">${d ? `<b>${d.day}</b><small>${esc(d.mon)}</small>` : `<b>${esc(s.no)}</b><small>SESSION</small>`}</span>
          <span class="mod-titles"><span class="kicker">Session ${esc(s.no)}${d ? ` · ${esc(d.long)}` : ""}${s.date === today ? ` <span class="today">Today</span>` : ""}</span>
            <h2>${esc(s.title)}</h2></span>
          <span class="mod-meta">${np} problem${np === 1 ? "" : "s"}<br>${nc} code file${nc === 1 ? "" : "s"}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="mod-body"><table class="unit ex-table">
          <colgroup><col class="w-type"><col><col class="w-meta"><col class="w-act"></colgroup>
          <thead><tr><th scope="col">Source</th><th scope="col">Problem / file</th><th scope="col">Difficulty / notes</th><th scope="col"><span class="sr">Actions</span></th></tr></thead>
          <tbody>${items.length ? items.map(exRow).join("") : `<tr class="empty-row"><td colspan="4">Exercises for this session will be posted here.</td></tr>`}</tbody>
        </table></div>
      </details>
    </section>`;
  }
  document.getElementById("exList").innerHTML = html ||
    `<p class="empty">${sessions.length ? "Nothing matches that search." : "No class sessions have been added yet."}</p>`;
}

document.getElementById("exSearch").addEventListener("input", renderSessions);
document.getElementById("exChips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  exFilter = b.dataset.k;
  document.querySelectorAll("#exChips .chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  renderSessions();
});
document.getElementById("exOrder").addEventListener("click", e => {
  exNewest = !exNewest;
  e.currentTarget.textContent = exNewest ? "Oldest first" : "Newest first";
  renderSessions();
});
document.getElementById("exList").addEventListener("click", e => {
  if (e.target.closest("a[href='#']")) e.preventDefault();
});
