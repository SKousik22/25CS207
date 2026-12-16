/* ===================== Homework (per section) =====================
   Reads one Google Sheet per section through the same Apps Script web app.
   One row per PROBLEM; rows are grouped into homework sets.

     Homework   | Problem                          | Deadline   | Note
     Homework 1 | Prove the Master theorem, case 2 | 20/12/2026 | Show every step
                | Solve T(n) = 2T(n/2) + n log n   |            |
     Homework 2 | Trace Kruskal on the given graph | 27/12/2026 |

   Leave the Homework cell empty to add another problem to the set above.
   The deadline belongs to the set: type it once, on the set's first row.   */
(function () {
  const $ = id => document.getElementById(id);
  const SECTIONS = ["8", "16"];
  const PICK_KEY = "daa-section";
  let cache = {};

  /* ---------- dates ---------- */
  const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  function parseDate(v) {
    const s = String(v || "").trim();
    if (!s) return null;
    let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);              // 2026-12-20 (what the script sends)
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    m = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4})$/);         // 20/12/2026, day first
    if (m) return new Date(+m[3], +m[2] - 1, +m[1]);
    const d = new Date(s);
    return isNaN(d) ? null : midnight(d);
  }
  const fmt = d => d.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  const daysAway = d => Math.round((midnight(d) - midnight(new Date())) / 86400000);

  /* ---------- sample data until the sheets are connected ---------- */
  function demo(section) {
    const day = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.toISOString().slice(0, 10); };
    const p = (text, note) => ({ text, note: note || "", url: "" });
    return {
      demo: true, section: "Section " + section, updated: new Date().toISOString(),
      items: [
        { title: "Homework 1", deadline: day(-7), problems: [
          p("State and prove the Master theorem, case 2", "Show every step"),
          p("Solve T(n) = 2T(n/2) + n log n by substitution"),
          p("Give the recurrence tree for T(n) = 3T(n/4) + n²")] },
        { title: "Homework 2", deadline: day(0), problems: [
          p("Prove that the greedy choice is optimal for fractional knapsack"),
          p("Build the Huffman tree for the given frequency table", "By hand"),
          p("Show that Kruskal's algorithm produces a minimum spanning tree"),
          p("Compare Prim and Kruskal on a dense graph, with reasoning")] },
        { title: "Homework 3", deadline: day(5), problems: [
          p("Write the recurrence for 0/1 knapsack and justify it"),
          p("Prove optimal substructure for the longest common subsequence"),
          p("Explain why 0/1 knapsack has no greedy solution")] },
        { title: "Homework 4", deadline: day(12), problems: [
          p("Describe the state space tree for the n-queens problem"),
          p("Derive a bound for the travelling salesman branch and bound")] }
      ]
    };
  }

  async function fetchHomework(section) {
    if (cache[section]) return cache[section];
    const url = CONFIG.homeworkUrl || CONFIG.trackerUrl || CONFIG.scriptUrl || "";
    let data;
    if (!url) data = demo(section);
    else {
      const res = await fetch(url + (url.includes("?") ? "&" : "?") + new URLSearchParams({ homework: section }));
      if (!res.ok) throw new Error("Could not reach the homework sheet. Please try again in a moment.");
      data = await res.json();
      if (data.error) throw new Error(data.error);
      if (data.notConfigured) data = demo(section);        // sheets not set up yet: show samples
    }
    cache[section] = data;
    return data;
  }

  /* ---------- render ---------- */
  function render(data) {
    const sets = (data.items || []).map(it => {
      const d = parseDate(it.deadline);
      const n = d ? daysAway(d) : null;
      const state = d === null ? "hw-none" : n < 0 ? "hw-past" : n === 0 ? "hw-today" : "hw-soon";
      return { ...it, d, n, state, problems: it.problems || [] };
    });

    // nearest deadline first; closed sets last, most recently closed first
    const rank = { "hw-today": 0, "hw-soon": 1, "hw-none": 2, "hw-past": 3 };
    sets.sort((a, b) => rank[a.state] - rank[b.state] ||
      (a.state === "hw-past" ? b.n - a.n : (a.n ?? 1e9) - (b.n ?? 1e9)));

    const open   = sets.filter(s => s.state === "hw-today" || s.state === "hw-soon").length;
    const today  = sets.filter(s => s.state === "hw-today").length;
    const closed = sets.filter(s => s.state === "hw-past").length;
    const firstOpen = sets.findIndex(s => s.state !== "hw-past");   // expand the most urgent one

    const bars = sets.map((s, i) => {
      let due;
      if (s.state === "hw-past")        due = `<span class="hw-due hw-closed">Closed · ${fmt(s.d)}</span>`;
      else if (s.state === "hw-today")  due = `<span class="hw-due hw-urgent">Hurry! The deadline is today.</span>`;
      else if (s.state === "hw-soon")   due = `<span class="hw-due hw-open">Due ${fmt(s.d)}<span class="hw-in">${s.n} day${s.n === 1 ? "" : "s"} left</span></span>`;
      else                              due = `<span class="hw-due hw-nodate">No deadline</span>`;

      const list = s.problems.length
        ? `<ol class="hw-problems">${s.problems.map(p => {
            const t = esc(p.text || "");
            const body = p.url
              ? `<a class="hw-p-t" href="${esc(p.url)}" target="_blank" rel="noopener">${t}<span aria-hidden="true"> ↗</span></a>`
              : `<span class="hw-p-t">${t}</span>`;
            return `<li>${body}${p.note ? `<span class="hw-p-note">${esc(p.note)}</span>` : ""}</li>`;
          }).join("")}</ol>`
        : `<p class="hw-empty">The problems for this homework haven't been posted yet.</p>`;

      const n = s.problems.length;
      return `<details class="hw-group ${s.state}"${i === firstOpen ? " open" : ""}>
        <summary>
          <span class="hw-body">
            <span class="hw-t">${esc(s.title || "Homework")}</span>
            <span class="hw-count">${n} problem${n === 1 ? "" : "s"}</span>
          </span>
          ${due}
          <span class="hw-chev" aria-hidden="true"></span>
        </summary>
        <div class="hw-panel">${list}</div>
      </details>`;
    }).join("");

    const when = data.updated
      ? new Date(data.updated).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "";
    $("hwResult").innerHTML = `
      <div class="hw-head">
        <span class="hw-sec">${esc(data.section || "")}</span>
        <span class="hw-counts"><b>${open}</b> open${today ? ` · <b class="urgent">${today}</b> due today` : ""} · <b>${closed}</b> closed</span>
        ${when ? `<span class="hw-when">Sheet updated ${esc(when)}</span>` : ""}
      </div>
      ${sets.length ? `<div class="hw-list">${bars}</div>`
                    : `<p class="note">No homework posted for this section yet.</p>`}
      ${data.demo ? `<p class="note">Sample homework. Connect your homework sheets in <code>Code.gs</code> to show the real list.</p>` : ""}`;
    $("hwResult").hidden = false;
    return open;
  }

  async function choose(section) {
    try { localStorage.setItem(PICK_KEY, section); } catch (e) { /* ignore */ }
    document.querySelectorAll("#hwPick .chip").forEach(b =>
      b.setAttribute("aria-pressed", b.dataset.section === section));
    $("hwMsg").textContent = "Loading…";
    $("hwResult").hidden = true;
    try {
      const data = await fetchHomework(section);
      $("hwMsg").textContent = "";
      const open = render(data);
      $("vtMeta-homework").textContent = `Section ${section} · ${open} open`;
    } catch (err) {
      $("hwMsg").textContent = err.message;
    }
  }

  document.getElementById("hwPick").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (b) choose(b.dataset.section);
  });

  // remember the section between visits
  let saved = null;
  try { saved = localStorage.getItem(PICK_KEY); } catch (e) { /* ignore */ }
  if (SECTIONS.includes(saved)) choose(saved);
})();
