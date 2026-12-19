/* ===================== Resource types ===================== */
const TYPES = {
  notes:    { label: "Notes",    plural: "notes",       icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 12h7M9 16h7M9 8h3"/>' },
  slides:   { label: "Slides",   plural: "slide decks", icon: '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M12 16v4M8 20h8"/>' },
  code:     { label: "Code",     plural: "code files",  icon: '<path d="M9 8l-4 4 4 4M15 8l4 4-4 4"/>' },
  video:    { label: "Video",    plural: "videos",      icon: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/>' },
  practice: { label: "Practice", plural: "problems",    icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M8 12l3 3 5-6"/>' },
  reading:  { label: "Reading",  plural: "readings",    icon: '<path d="M3 5.5c3-1 6-1 9 1 3-2 6-2 9-1V19c-3-1-6-1-9 1-3-2-6-2-9-1z"/><path d="M12 6.5V20"/>' },
  link:     { label: "Link",     plural: "links",       icon: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>' }
};
const ORDER = Object.keys(TYPES);
const ico = t => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${TYPES[t].icon}</svg>`;

/* Recognised sites: [pattern, display name, type] (type null = decide elsewhere) */
const PLATFORMS = [
  [/leetcode\.(com|cn)/, "LeetCode", "practice"],
  [/(practice\.geeksforgeeks\.org|geeksforgeeks\.org\/problems)/, "GeeksforGeeks", "practice"],
  [/geeksforgeeks\.org/, "GeeksforGeeks", "reading"],
  [/codeforces\.com/, "Codeforces", "practice"],
  [/hackerrank\.com/, "HackerRank", "practice"],
  [/codechef\.com/, "CodeChef", "practice"],
  [/hackerearth\.com/, "HackerEarth", "practice"],
  [/spoj\.com/, "SPOJ", "practice"],
  [/atcoder\.jp/, "AtCoder", "practice"],
  [/cses\.fi/, "CSES", "practice"],
  [/interviewbit\.com/, "InterviewBit", "practice"],
  [/(naukri\.com\/code360|codingninjas\.com)/, "Code360", "practice"],
  [/(youtube\.com|youtu\.be)/, "YouTube", "video"],
  [/vimeo\.com/, "Vimeo", "video"],
  [/nptel\.ac\.in/, "NPTEL", "video"],
  [/(github\.com|gist\.github)/, "GitHub", "code"],
  [/colab\.research\.google\.com/, "Colab", "code"],
  [/replit\.com/, "Replit", "code"],
  [/docs\.google\.com\/presentation/, "Google Slides", "slides"],
  [/docs\.google\.com\/document/, "Google Docs", "notes"],
  [/drive\.google\.com/, "Google Drive", null],
  [/cp-algorithms\.com/, "cp-algorithms", "reading"],
  [/visualgo\.net/, "VisuAlgo", "reading"],
  [/wikipedia\.org/, "Wikipedia", "reading"],
  [/medium\.com/, "Medium", "reading"],
  [/dev\.to/, "DEV", "reading"],
  [/hashnode\./, "Hashnode", "reading"],
  [/substack\.com/, "Substack", "reading"],
  [/(blogspot\.|wordpress\.|\/blog)/, null, "reading"]
];
const CODE_EXT = ["py","js","ts","java","c","cpp","cc","h","hpp","cs","go","rs","php","rb","sql","sh","ipynb","json","m","r","kt","swift","scala","hs"];

function platformOf(url) {
  let host = "";
  try { host = new URL(url).hostname.replace(/^www\./, ""); } catch { return { name: "", type: null }; }
  for (const [re, name, type] of PLATFORMS) if (re.test(url)) return { name: name || host, type };
  return { name: host, type: null };
}
function typeFromName(name, mime = "") {
  const ext = (String(name).split(/[?#]/)[0].split(".").pop() || "").toLowerCase();
  if (ext === "pdf" || mime === "application/pdf")              // PDFs are slides unless the name says notes
    return /note|handout|cheat|summary/i.test(String(name)) ? "notes" : "slides";
  if (["ppt","pptx","key","odp"].includes(ext) || mime.includes("presentation")) return "slides";
  if (CODE_EXT.includes(ext) || mime.startsWith("text/x-")) return "code";
  if (["doc","docx","txt","md","odt","rtf"].includes(ext) || mime.includes("document")) return "notes";
  if (["mp4","mkv","webm","mov","avi"].includes(ext) || mime.startsWith("video/")) return "video";
  return null;
}
/* "https://leetcode.com/problems/two-sum/" -> "Two Sum" */
function titleFromUrl(url) {
  const cf = String(url).match(/codeforces\.com\/(?:problemset\/problem|contest|gym)\/(\d+)\/(?:problem\/)?([A-Z]\d?)/i);
  if (cf) return `Problem ${cf[1]}${cf[2].toUpperCase()}`;
  try {
    const seg = new URL(url).pathname.split("/").filter(x => x && !/^(problems?|description|submissions|editorial|challenges|en|dsa|\d+)$/i.test(x)).pop() || new URL(url).hostname;
    return decodeURIComponent(seg).replace(/\.\w+$/, "").replace(/[-_]?\d{3,}$/, "").replace(/[-_]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
  } catch { return url; }
}

/* ===================== Helpers ===================== */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const fmtSize = b => !b ? "" : b > 1048576 ? (b / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(b / 1024)) + " KB";
const fmtDate = d => d ? new Date(d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
const pad = n => String(n).padStart(2, "0");

/* "Module 2 – Divide and Conquer" -> { no: "2", title: "Divide and Conquer" } */
function splitTitle(s) {
  const m = String(s).match(/^\s*(?:module|mod|unit|chapter|ch|week|lecture|session|class|day|lab|m|u)?\s*(\d+(?:\.\d+)*)\s*[-–—:.)|]*\s+(.+)$/i);
  return m ? { no: m[1], title: m[2] } : { no: null, title: String(s) };
}

/* ===================== Normalise data ===================== */
function normItem(raw) {
  if (raw.kind === "file") {                       // a file from Google Drive
    const native = String(raw.mimeType).startsWith("application/vnd.google-apps");
    const type = TYPES[raw.type] ? raw.type : (typeFromName(raw.name, raw.mimeType) || "link");
    const ext = native ? (raw.mimeType.includes("presentation") ? "Google Slides" : raw.mimeType.includes("document") ? "Google Docs" : "")
                       : (raw.name.match(/\.([a-z0-9]{1,5})$/i) || [])[1]?.toUpperCase();
    return {
      type,
      title: type === "code" ? raw.name : raw.name.replace(/\.[a-z0-9]{1,5}$/i, ""),
      url: raw.url || `https://drive.google.com/file/d/${raw.id}/view`,
      download: native ? "" : `https://drive.google.com/uc?export=download&id=${raw.id}`,
      meta: [ext, fmtSize(+raw.size), fmtDate(raw.modifiedTime)],
      note: ""
    };
  }
  const url = String(raw.url || "").trim();        // a typed link (content.js or links.txt)
  const p = url && url !== "#" ? platformOf(url) : { name: "", type: null };
  const type = TYPES[String(raw.type || "").toLowerCase()] ? raw.type.toLowerCase()
             : (p.type || typeFromName(url) || "link");
  return {
    type,
    title: raw.title || titleFromUrl(url),
    url, download: raw.download || "",
    meta: [p.name],
    note: raw.note || ""
  };
}

/* Drive mode: keep the planned outline (content.js) and attach each Drive file to its topic.
   A file matches a topic by its leading number ("03 - Merge sort.pdf" -> topic 3 of that unit)
   or by the topic title appearing in the file name. Unmatched Drive items are added to the unit. */
function mergeDrive(data) {
  const key = t => String(t || "").toLowerCase().replace(/\.[a-z0-9]{1,5}$/, "").replace(/[^a-z0-9]+/g, "");
  const dmods = data.modules || [];
  const used = new Set();
  const out = CONTENT.map((pm, i) => {
    const pno = splitTitle(pm.title).no || String(i + 1);
    const dm = dmods.find(m => (String(m.title).match(/module\s*(\d+)/i) || [])[1] === pno);
    if (dm) used.add(dm);
    const matched = new Set();
    const units = pm.units.map((pu, j) => {
      const du = dm && (dm.units || []).find(u => (String(u.title).match(/unit\s*(\d+)/i) || [])[1] === String(j + 1));
      if (du) matched.add(du);
      const files = du ? du.items.slice() : [];
      const taken = new Set();
      const items = pu.items.map((pi, k) => {
        const hit = files.find((f, x) => {
          if (taken.has(x) || f.kind !== "file") return false;
          const n = (String(f.name).match(/^\s*0*(\d+)\b/) || [])[1];
          const a = key(f.name), b = key(pi.title);
          return (n && +n === k + 1) || (b.length > 5 && (a.includes(b) || (a.length > 5 && b.includes(a))));
        });
        if (!hit) return pi;
        taken.add(files.indexOf(hit));
        const type = typeFromName(hit.name, hit.mimeType) || "slides";
        const native = String(hit.mimeType).startsWith("application/vnd.google-apps");
        return { type, title: pi.title, url: hit.url || `https://drive.google.com/file/d/${hit.id}/view`,
                 download: native ? "" : `https://drive.google.com/uc?export=download&id=${hit.id}`, note: pi.note || "" };
      });
      const extra = files.filter((f, x) => !taken.has(x));
      return { title: pu.title, items: items.concat(extra) };
    });
    // a Drive folder that is not one of the planned units (or loose files in the module
    // folder, which arrive as "General") must still be shown, not silently dropped
    if (dm) (dm.units || []).forEach(u => { if (!matched.has(u) && (u.items || []).length) units.push(u); });
    return { title: pm.title, units };
  });
  dmods.filter(m => !used.has(m) && /^\s*module\s*\d/i.test(m.title)).forEach(m => out.push(m));
  return out;
}

function normalise(data) {
  const mods = Array.isArray(data) ? data : (data.modules || []);
  return mods.map((m, i) => {
    const mt = splitTitle(m.title);
    const no = mt.no || String(i + 1);
    const units = (m.units || []).map((u, j) => {
      const ut = splitTitle(u.title);
      const items = (u.items || []).map(normItem)
        .map((it, k) => ({ ...it, k, uid: `t-${no}-${j}-${k}` }))   // stable anchor, survives sorting
        .sort((a, b) => ORDER.indexOf(a.type) - ORDER.indexOf(b.type) || a.k - b.k);
      return { no: ut.no || `${no}.${j + 1}`, title: ut.title, items };
    });
    return { no, title: mt.title, units };
  });
}

/* Coding exercises: one entry per class session */
const EX_ORDER = ["practice", "code", "video", "reading", "notes", "slides", "link"];
const isoDate = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
function parseSessionTitle(s) {
  s = String(s || "").trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})\s*[-–—:|]?\s*(.*)$/);          // 2026-12-14 Merge sort
  if (m) return { date: isoDate(m[1], m[2], m[3]), no: null, title: m[4] };
  m = s.match(/^(\d{1,2})[-./](\d{1,2})[-./](\d{4})\s*[-–—:|]?\s*(.*)$/);      // 14-12-2026 Merge sort
  if (m) return { date: isoDate(m[3], m[2], m[1]), no: null, title: m[4] };
  const t = splitTitle(s);                                                       // Session 5 - Merge sort
  return { date: "", no: t.no, title: t.no ? t.title : s };
}
function normaliseSessions(list) {
  const out = (list || []).map(raw => {
    const p = raw.date ? { date: String(raw.date), no: raw.session ? String(raw.session) : null, title: raw.title || "" }
                       : parseSessionTitle(raw.title);
    const items = (raw.items || []).map(normItem).map((it, k) => ({ ...it, k }))
      .sort((a, b) => EX_ORDER.indexOf(a.type) - EX_ORDER.indexOf(b.type) || a.k - b.k);
    return { ...p, items };
  });
  if (out.length && out.every(x => x.date)) out.sort((a, b) => a.date.localeCompare(b.date));
  out.forEach((x, i) => { x.no = x.no || String(i + 1); if (!x.title) x.title = `Session ${x.no}`; });
  return out;
}

/* ===================== Render ===================== */
let modules = [], sessions = [], activeType = "all", demo = false;

function counts(items) {
  const n = {}; items.forEach(it => n[it.type] = (n[it.type] || 0) + 1); return n;
}

function metaCell(it) {
  const parts = it.meta.filter(Boolean).map(esc);
  if (it.note) {
    const d = it.note.match(/^(easy|medium|hard)\b/i);
    parts.push(d ? `<span class="diff ${d[1].toLowerCase()}">${esc(it.note)}</span>` : esc(it.note));
  }
  return parts.join('<span class="sep">·</span>');
}

function row(it) {
  const placeholder = !it.url || it.url === "#";
  const href = placeholder ? "" : ` href="${esc(it.url)}" target="_blank" rel="noopener"`;
  const title = placeholder ? `<span class="t">${esc(it.title)}</span>` : `<a class="t"${href}>${esc(it.title)}</a>`;
  const open = placeholder ? `<span class="btn off" title="Link not added yet">Soon</span>`
                           : `<a class="btn"${href}>Open<span aria-hidden="true"> ↗</span></a>`;
  const dl = it.download ? `<a class="btn ghost" href="${esc(it.download)}" title="Download" aria-label="Download ${esc(it.title)}">⤓</a>` : "";
  return `<tr id="${esc(it.uid || "")}" style="--c:var(--t-${it.type})">
    <td class="c-type"><span class="tag">${ico(it.type)}${TYPES[it.type].label}</span></td>
    <td class="c-title">${title}</td>
    <td class="c-meta">${metaCell(it)}</td>
    <td class="c-act">${open}${dl}</td></tr>`;
}

function pills(n) {
  return ORDER.filter(t => n[t]).map(t =>
    `<span class="pill" style="--c:var(--t-${t})" title="${n[t]} ${TYPES[t].plural}">${ico(t)}${n[t]}</span>`).join("");
}

function render() {
  const q = document.getElementById("search").value.trim().toLowerCase();
  const filtering = q || activeType !== "all";
  let html = "";

  for (const m of modules) {
    let unitsHtml = "", shown = 0, unitCount = 0;
    for (const u of m.units) {
      const ctx = `${m.title} ${u.title}`.toLowerCase();
      const items = u.items.filter(it =>
        (activeType === "all" || it.type === activeType) &&
        (!q || `${it.title} ${it.meta.join(" ")} ${it.note} ${ctx}`.toLowerCase().includes(q)));
      if (filtering && !items.length) continue;
      unitCount++; shown += items.length;
      unitsHtml += `<table class="unit">
        <caption><div class="cap"><span class="unit-no">Unit ${esc(u.no)}</span><span class="unit-title">${esc(u.title)}</span>
          <span class="pills">${pills(counts(items))}</span></div></caption>
        <colgroup><col class="w-type"><col><col class="w-meta"><col class="w-act"></colgroup>
        <thead><tr><th scope="col">Type</th><th scope="col">Resource</th><th scope="col">Source / details</th><th scope="col"><span class="sr">Actions</span></th></tr></thead>
        <tbody>${items.length ? items.map(row).join("")
          : `<tr class="empty-row"><td colspan="4">Materials for this unit will be posted here.</td></tr>`}</tbody>
      </table>`;
    }
    if (filtering && !unitCount) continue;
    html += `<section class="module" id="module-${esc(m.no)}">
      <details open>
        <summary class="mod-head">
          <span class="mod-num">${esc(pad(m.no))}</span>
          <span class="mod-titles"><span class="kicker">Module ${esc(m.no)}</span><h2>${esc(m.title)}</h2></span>
          <span class="mod-meta">${unitCount} unit${unitCount === 1 ? "" : "s"}<br>${shown} resource${shown === 1 ? "" : "s"}</span>
          <span class="chev" aria-hidden="true"></span>
        </summary>
        <div class="mod-body">${unitsHtml}</div>
      </details>
    </section>`;
  }
  document.getElementById("content").innerHTML = html || `<p class="empty">Nothing matches that search.</p>`;
}

function renderOverview() {
  const all = modules.flatMap(m => m.units.flatMap(u => u.items));
  const n = counts(all);
  const unitsTotal = modules.reduce((s, m) => s + m.units.length, 0);
  const stat = (v, l) => `<span><strong>${v}</strong>${l}</span>`;
  document.getElementById("stats").innerHTML =
    stat(modules.length, "modules") + stat(unitsTotal, "units") +
    stat((n.notes || 0) + (n.slides || 0), "notes & slides") + stat(n.code || 0, "code files") +
    stat(n.video || 0, "videos") +
    stat(sessions.reduce((s, x) => s + x.items.filter(i => i.type === "practice").length, 0), "practice problems");

  const NEON = ["var(--neon)", "var(--accent)", "var(--hot)", "var(--t-video)", "var(--t-slides)", "var(--t-reading)"];
  const totalUnits = modules.reduce((s, m) => s + m.units.length, 0);
  document.getElementById("glanceMeta").textContent = `${modules.length} modules · ${totalUnits} units`;
  document.getElementById("syllabus").innerHTML = modules.map((m, i) => {
    const c = m.units.reduce((s, u) => s + u.items.length, 0);
    const units = m.units.map(u => `
      <details class="g-unit">
        <summary>
          <span class="g-uno">Unit ${esc(u.no)}</span>
          <span class="g-uname">${esc(u.title)}</span>
          <span class="g-ucount">${u.items.length}</span>
        </summary>
        <ol class="g-topics">${u.items.slice().sort((a, b) => a.k - b.k).map(it =>
          `<li><a class="g-topic" href="#${esc(it.uid)}">${esc(it.title)}</a></li>`).join("")}</ol>
      </details>`).join("");
    return `<div class="g-slot" style="--i:${i}">
      <div class="g-card" style="--c:${NEON[i % NEON.length]}">
        <span class="g-no">${esc(pad(m.no))}</span>
        <a class="g-title" href="#module-${esc(m.no)}">${esc(m.title)}</a>
        <div class="g-tree">${units}</div>
        <span class="g-foot"><b>${c}</b> resources · ${m.units.length} unit${m.units.length === 1 ? "" : "s"}</span>
      </div></div>`;
  }).join("");

  const used = ORDER.filter(t => n[t]);
  document.getElementById("chips").innerHTML =
    `<button class="chip" data-type="all" aria-pressed="true">All</button>` +
    used.map(t => `<button class="chip" data-type="${t}" aria-pressed="false" style="--c:var(--t-${t})">${ico(t)}${TYPES[t].label}</button>`).join("");
}

/* ===================== Events ===================== */
document.getElementById("search").addEventListener("input", render);
document.getElementById("chips").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  activeType = b.dataset.type;
  document.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
  render();
});
document.getElementById("toggleAll").addEventListener("click", e => {
  const all = [...document.querySelectorAll(".module details")];
  const open = !all.every(d => d.open);
  all.forEach(d => d.open = open);
  e.currentTarget.textContent = open ? "Collapse all" : "Expand all";
});
document.getElementById("content").addEventListener("click", e => {
  if (demo && e.target.closest("a[href='#']")) e.preventDefault();
});

/* ===================== Start ===================== */
async function loadDrive() {
  const res = await fetch(CONFIG.scriptUrl);
  if (!res.ok) throw new Error("Could not load the Drive folder. Check the script URL and that the web app is deployed with access set to 'Anyone'.");
  return res.json();
}

/* ===================== Views: #materials, #exercises, #tracker =====================
   The open section is kept in `currentView`. The address bar is updated when the browser
   allows it, so links like yoursite/#exercises still work; inside sandboxed previews and
   some embeds that isn't allowed, and the page simply works without it. */
const VIEWS = ["materials", "exercises", "labs", "papers", "cheatsheet", "homework", "tracker"];
let currentView = null;

function viewFromHash(h) {
  return VIEWS.includes(h) ? h
    : h.startsWith("session-") ? "exercises"
    : (h.startsWith("module-") || h.startsWith("t-")) ? "materials" : null;
}
function setUrlHash(h) {
  try { history.pushState(null, "", h || location.href.split("#")[0]); } catch (e) { /* sandboxed page: ignore */ }
}
function applyView(v, scroll) {
  currentView = v;
  VIEWS.forEach(x => { const el = document.getElementById("view-" + x); if (el) el.hidden = x !== v; });
  document.querySelectorAll(".vt").forEach(a => a.toggleAttribute("aria-current", a.dataset.view === v));
  document.getElementById("viewHint").hidden = !!v;
  if (v && scroll) {
    const top = document.getElementById("view-" + v).getBoundingClientRect().top + scrollY - 12;
    scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    if (v === "tracker") setTimeout(() => document.getElementById("roll").focus({ preventScroll: true }), 400);
  }
}
function showView(scroll) {                       // follow the address bar (#exercises, #module-3, #session-12)
  const h = location.hash.slice(1);
  const v = viewFromHash(h);
  applyView(v, scroll === true && VIEWS.includes(h));
  if (h.startsWith("module-") || h.startsWith("session-")) {
    const d = document.querySelector(`#${CSS.escape(h)} details`); if (d) { d.open = true; d.scrollIntoView(); }
  } else if (h.startsWith("t-")) {                // a shared link to one topic's row
    const tr = document.getElementById(h);
    if (tr) {
      const d = tr.closest("details"); if (d) d.open = true;
      tr.scrollIntoView({ block: "center" });
      tr.classList.add("flash");
    }
  }
}
window.addEventListener("hashchange", () => showView(true));
window.addEventListener("popstate", () => showView(false));

/* Course at a glance: open Course materials at that module */
document.getElementById("syllabus").addEventListener("click", e => {
  const topic = e.target.closest("a.g-topic");             // a topic -> its row in Course materials
  if (topic) { e.preventDefault(); gotoResource(topic.getAttribute("href").slice(1)); return; }
  const a = e.target.closest("a.g-title"); if (!a) return;  // unit summaries toggle on their own
  e.preventDefault();
  const id = a.getAttribute("href").slice(1);
  applyView("materials");
  const sec = document.getElementById(id), d = sec && sec.querySelector("details");
  if (d) { d.open = true; sec.scrollIntoView({ behavior: smoothness() }); }
  setUrlHash("#" + id);
});

function smoothness() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/* Open Course materials at one topic's row and flash it */
function gotoResource(uid) {
  applyView("materials");

  // a live search or type filter could be hiding the row - clear it first
  const search = document.getElementById("search");
  if (search.value || activeType !== "all") {
    search.value = "";
    activeType = "all";
    document.querySelectorAll("#chips .chip").forEach(c =>
      c.setAttribute("aria-pressed", c.dataset.type === "all"));
    render();
  }

  const tr = document.getElementById(uid);
  if (!tr) return;
  const d = tr.closest("details");
  if (d) d.open = true;
  tr.scrollIntoView({ behavior: smoothness(), block: "center" });
  document.querySelectorAll("tr.flash").forEach(x => x.classList.remove("flash"));
  void tr.offsetWidth;                 // restart the animation if the same row is picked twice
  tr.classList.add("flash");
  setUrlHash("#" + uid);
}

/* Tap a card to open its section; tap the open card again to close it */
document.querySelectorAll(".vt").forEach(a => a.addEventListener("click", e => {
  e.preventDefault();
  const v = a.dataset.view;
  if (currentView === v) { applyView(null); setUrlHash(""); }
  else { applyView(v, true); setUrlHash("#" + v); }
}));

/* ---- Remember the last Drive answer so a repeat visit paints at once ---- */
const CACHE_KEY = "daa-drive-v1";
function readCache() {
  try { const t = localStorage.getItem(CACHE_KEY); return t ? JSON.parse(t) : null; } catch (e) { return null; }
}
function writeCache(d) {
  try { localStorage.setItem(CACHE_KEY, JSON.stringify(d)); } catch (e) { /* blocked or full: no cache, no harm */ }
}

/* Draw everything from whatever we have now. data = null -> the planned outline in content.js */
function applyData(data) {
  if (data) {
    const hasModuleFolders = (data.modules || []).some(m => /^\s*module\s*\d/i.test(m.title || ""));
    modules = normalise(typeof CONTENT !== "undefined" ? (hasModuleFolders ? mergeDrive(data) : CONTENT) : data);
    sessions = normaliseSessions(data.exercises || []);
    if (typeof driveLabs !== "undefined") driveLabs = data.labs || null;
    if (typeof drivePapers !== "undefined") drivePapers = data.papers || null;
  } else {
    modules  = normalise(typeof CONTENT !== "undefined" ? CONTENT : []);
    sessions = normaliseSessions(typeof EXERCISES !== "undefined" ? EXERCISES : []);
  }

  renderOverview();
  render();

  const res = modules.reduce((s, m) => s + m.units.reduce((t, x) => t + x.items.length, 0), 0);
  const probs = sessions.reduce((s, x) => s + x.items.filter(i => i.type === "practice").length, 0);
  document.getElementById("vtMeta-materials").textContent = `${modules.length} modules · ${res} resources`;
  document.getElementById("vtMeta-exercises").textContent = `${sessions.length} sessions · ${probs} problems`;
  document.getElementById("vtMeta-tracker").textContent = "Roll-number lookup";

  const labs = typeof labList === "function" ? labList() : [];
  const papers = typeof paperList === "function" ? paperList() : [];
  const algos = typeof CHEAT_GROUPS !== "undefined" ? CHEAT_GROUPS.reduce((s, g) => s + g.rows.length, 0) : 0;
  const yrs = new Set(papers.map(p => p.year)).size;
  document.getElementById("vtMeta-labs").textContent = `${labs.length} programs · C`;
  document.getElementById("vtMeta-papers").textContent = `${papers.length} papers · ${yrs} year${yrs === 1 ? "" : "s"}`;
  document.getElementById("vtMeta-cheatsheet").textContent = `${algos} algorithms · ready now`;

  if (typeof renderExercises === "function") renderExercises();
  if (typeof renderLabs === "function") renderLabs();
  if (typeof renderPapers === "function") renderPapers();
  if (typeof renderCheat === "function") renderCheat();
}

async function init() {
  document.title = `${CONFIG.courseTitle} · ${CONFIG.classTag}`;
  document.getElementById("courseTitle").textContent = CONFIG.courseTitle;
  document.getElementById("classTag").textContent = CONFIG.classTag;
  document.getElementById("instructor").textContent = CONFIG.instructor;
  document.getElementById("avatar").textContent = CONFIG.instructor.split(/\s+/).map(w => w[0]).join("").slice(0, 2).toUpperCase();
  if (CONFIG.office) {
    document.getElementById("office").textContent = `Office: ${CONFIG.office}`;
  };
  document.getElementById("footer").textContent = `${CONFIG.courseTitle} · ${CONFIG.classTag} · ${CONFIG.instructor}`;

  // Syllabus download button
  if (CONFIG.syllabusUrl) {
    const btn = document.getElementById("syllabusBtn");
    btn.href = CONFIG.syllabusUrl; btn.hidden = false;
  }

  // Reference books
  if (CONFIG.books && CONFIG.books.length) {
    const ref = document.getElementById("references");
    ref.innerHTML = `<h3>Reference Books</h3><ol>${CONFIG.books.map(b => `<li>${esc(b)}</li>`).join("")}</ol>`;
    ref.hidden = false;
  }

  const live = !!CONFIG.scriptUrl;
  const cached = live ? readCache() : null;

  // 1. Paint straight away: last visit's Drive data, or the planned outline.
  if (!live) {
    demo = true;
    const note = document.getElementById("demoNote");
    if (note) note.hidden = !JSON.stringify(typeof CONTENT !== "undefined" ? CONTENT : []).includes('"#"');
  }
  applyData(cached);
  showView();
  if (!live) return;

  // 2. Then fetch Drive in the background and repaint when it lands.
  try {
    const data = await loadDrive();
    writeCache(data);
    applyData(data);
    if (location.hash) showView();
  } catch (err) {
    if (!cached) {                                  // nothing to show: say what went wrong
      document.getElementById("content").innerHTML = `<p class="note">${esc(err.message)}</p>`;
      const ex = document.getElementById("exList"); if (ex) ex.innerHTML = `<p class="note">${esc(err.message)}</p>`;
    }
  }
}
document.addEventListener("DOMContentLoaded", init);
