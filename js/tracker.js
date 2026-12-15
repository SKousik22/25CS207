/* ===================== Assignment tracker ===================== */
(function () {
  const $ = id => document.getElementById(id);
  const MISSING = /^(|-|—|–|x|ns|ab|absent|not submitted|nil|na|n\/a)$/i;
  const NUM = /^-?\d+(\.\d+)?$/;

  /* ---------- sample data until the sheet is connected ---------- */
  function demo(roll) {
    const a = (title, value, max = "10") => ({ title, value, max });
    return {
      found: true, demo: true, section: "Section A", roll: roll.toUpperCase(), name: "Sample Student",
      updated: "2026-12-12T10:00:00Z",
      assignments: [
        a("A1: Asymptotic analysis", "9"), a("A2: Recurrences", "7.5"), a("A3: Merge & quick sort", "10"),
        a("A4: Binary search", "8"), a("A5: Greedy", ""), a("A6: Huffman coding", "Pending"),
        a("A7: Dynamic programming", "6"), a("A8: Graphs (BFS/DFS)", "")
      ]
    };
  }

  async function fetchRecord(roll) {
    const url = CONFIG.trackerUrl || "";
    if (!url) return demo(roll);
    const q = new URLSearchParams({ roll });
    const res = await fetch(url + (url.includes("?") ? "&" : "?") + q);
    if (!res.ok) throw new Error("The tracker could not reach the marks sheet. Please try again later.");
    return res.json();
  }

  /* ---------- render ---------- */
  function render(r) {
    let done = 0, got = 0, maxAll = 0, hasMax = true;
    const rows = r.assignments.map((a, i) => {
      const v = String(a.value ?? "").trim(), m = String(a.max ?? "").trim();
      const max = NUM.test(m) ? +m : null;
      if (max === null) hasMax = false; else maxAll += max;
      let status, cls, marks = "—", pct = 0;
      if (NUM.test(v)) {
        done++; got += +v; status = "Completed"; cls = "ok"; marks = v;
        pct = max ? Math.max(0, Math.min(100, (+v / max) * 100)) : 0;
      } else if (MISSING.test(v)) {
        status = "Not submitted"; cls = "miss";
      } else {
        done++; status = v.charAt(0).toUpperCase() + v.slice(1); cls = "wait";
      }
      return `<tr>
        <td class="mono num-col">${String(i + 1).padStart(2, "0")}</td>
        <td class="tr-title">${esc(a.title)}</td>
        <td><span class="st ${cls}">${esc(status)}</span></td>
        <td class="num mono">${esc(marks)}${max !== null ? `<span class="muted"> / ${esc(m)}</span>` : ""}</td>
        <td class="bar-col">${cls === "ok" && max ? `<span class="bar"><i style="width:${pct.toFixed(0)}%"></i></span>` : ""}</td>
      </tr>`;
    }).join("");

    const total = r.assignments.length;
    const round = n => Math.round(n * 100) / 100;
    const pctAll = hasMax && maxAll ? Math.round((got / maxAll) * 100) : null;
    const stat = (v, l) => `<div class="tr-stat"><strong>${v}</strong><span>${l}</span></div>`;

    $("trackerResult").innerHTML = `
      ${r.demo ? `<p class="note">Sample data. Add your Apps Script URL as <code>trackerUrl</code> in <code>js/config.js</code> to read your marks sheets.</p>` : ""}
      <div class="tr-card tr-report">
        <div class="tr-who">
          <div>
            <p class="kicker">${esc(r.section || "")}</p>
            <h3>${esc(r.name || r.roll)}</h3>
            <p class="muted mono">${esc(r.roll)}</p>
          </div>
          ${r.updated ? `<p class="muted tr-upd">Marks updated ${esc(fmtDate(r.updated))}</p>` : ""}
        </div>
        <div class="tr-stats">
          ${stat(`${done}<small> / ${total}</small>`, "assignments completed")}
          ${stat(`${round(got)}${hasMax ? `<small> / ${round(maxAll)}</small>` : ""}`, "total marks")}
          ${pctAll !== null ? stat(`${pctAll}<small>%</small>`, "overall score") : ""}
        </div>
        <div class="bar big" aria-hidden="true"><i style="width:${total ? Math.round(done / total * 100) : 0}%"></i></div>
        <table class="tr-table">
          <caption class="sr">Marks per assignment</caption>
          <thead><tr><th scope="col">No.</th><th scope="col">Assignment</th><th scope="col">Status</th><th scope="col" class="num">Marks</th><th scope="col"><span class="sr">Score bar</span></th></tr></thead>
          <tbody>${rows || `<tr><td colspan="5" class="muted">No assignments have been added yet.</td></tr>`}</tbody>
        </table>
        ${r.remarks ? `<p class="tr-remarks"><b>Remarks:</b> ${esc(r.remarks)}</p>` : ""}
      </div>`;
  }

  /* ---------- form ---------- */
  $("roll").addEventListener("input", () => { $("trackerMsg").textContent = ""; $("trackerMsg").className = "tr-msg"; });
  $("trackerForm").addEventListener("submit", e => e.preventDefault());
  $("trackerGo").addEventListener("click", lookup);
  $("roll").addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); lookup(); } });
  async function lookup() {
    const roll = $("roll").value.trim(), msg = $("trackerMsg");
    msg.className = "tr-msg";
    if (!roll) { msg.textContent = "Enter your roll number first."; msg.classList.add("err"); $("roll").focus(); return; }
    msg.textContent = "Looking up your record…";
    $("trackerResult").innerHTML = "";
    try {
      const r = await fetchRecord(roll);
      if (r.error) { msg.textContent = r.error; msg.classList.add("err"); return; }
      if (!r.found) { msg.textContent = `No record found for roll number "${roll}". Check it and try again.`; msg.classList.add("err"); return; }
      msg.textContent = "";
      render(r);
    } catch (err) {
      msg.textContent = err.message || "Something went wrong. Please try again."; msg.classList.add("err");
    }
  }
})();
