/* ===================== A* graph traversal background ===================== */
(function () {
  const canvas = document.getElementById("astarBg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  /* --- theme colours --- */
  const COL = {
    node:      "rgba(135,150,173,.12)",    // idle node
    edge:      "rgba(26,39,56,.4)",        // idle edge
    open:      "rgba(34,211,238,.5)",      // frontier (cyan)
    closed:    "rgba(57,255,136,.18)",      // explored (dim green)
    path:      "#39ff88",                   // final path (neon green)
    pathGlow:  "rgba(57,255,136,.35)",
    start:     "#22d3ee",                   // start node
    end:       "#ff3d71",                   // end node
  };

  /* --- grid config --- */
  const SPACING = 52;          // px between nodes
  let cols, rows, nodes;

  /* --- node object --- */
  function makeNode(col, row) {
    return {
      col, row,
      x: 0, y: 0,               // set on resize
      neighbours: [],
      wall: false,
      // A* fields
      g: Infinity, h: 0, f: Infinity,
      parent: null,
      state: "idle",             // idle | open | closed | path | start | end
      stateT: 0,                 // time state was set (for fade-in)
    };
  }

  function idx(c, r) { return r * cols + c; }

  /* --- build graph --- */
  function buildGraph() {
    nodes = [];
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        nodes.push(makeNode(c, r));

    // connect 4-neighbours (+ diagonals at 1.41 cost)
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const n = nodes[idx(c, r)];
        const dirs = [[0,-1],[0,1],[-1,0],[1,0],[-1,-1],[-1,1],[1,-1],[1,1]];
        for (const [dc, dr] of dirs) {
          const nc = c + dc, nr = r + dr;
          if (nc >= 0 && nc < cols && nr >= 0 && nr < rows) {
            n.neighbours.push({ node: nodes[idx(nc, nr)], cost: (dc && dr) ? 1.414 : 1 });
          }
        }
      }
    }

    // scatter random walls (~20%)
    for (const n of nodes) n.wall = Math.random() < 0.2;

    positionNodes();
    renderBase();
  }

  function positionNodes() {
    const ox = (canvas.width  - (cols - 1) * SPACING) / 2;
    const oy = (canvas.height - (rows - 1) * SPACING) / 2;
    for (const n of nodes) {
      n.x = ox + n.col * SPACING;
      n.y = oy + n.row * SPACING;
    }
  }

  /* --- A* state machine --- */
  let openSet = [], startNode, endNode, phase, stepTimer, pathNodes = [];
  const STEP_MS = 38;          // ms between exploration steps
  const PAUSE_MS = 2800;       // pause after path found before restart

  function heuristic(a, b) {
    return Math.abs(a.col - b.col) + Math.abs(a.row - b.row);
  }

  function pickEndpoints() {
    const margin = 2;
    const free = nodes.filter(n => !n.wall);
    if (free.length < 2) return false;

    // pick start in top-left quadrant, end in bottom-right quadrant
    const topLeft = free.filter(n => n.col < cols / 2 && n.row < rows / 2);
    const botRight = free.filter(n => n.col >= cols / 2 && n.row >= rows / 2);
    const pool1 = topLeft.length ? topLeft : free;
    const pool2 = botRight.length ? botRight : free;

    startNode = pool1[Math.floor(Math.random() * pool1.length)];
    do { endNode = pool2[Math.floor(Math.random() * pool2.length)]; } while (endNode === startNode);

    startNode.state = "start"; startNode.stateT = performance.now();
    endNode.state = "end"; endNode.stateT = performance.now();
    return true;
  }

  function resetSearch() {
    for (const n of nodes) {
      n.g = Infinity; n.h = 0; n.f = Infinity;
      n.parent = null; n.state = n.wall ? "idle" : "idle";
      n.stateT = 0;
    }
    openSet = []; pathNodes = []; phase = "search";

    if (!pickEndpoints()) { phase = "done"; return; }

    startNode.g = 0;
    startNode.h = heuristic(startNode, endNode);
    startNode.f = startNode.h;
    openSet.push(startNode);
    stepTimer = performance.now();
  }

  function stepSearch(now) {
    if (now - stepTimer < STEP_MS) return;
    stepTimer = now;

    if (!openSet.length) { phase = "pause"; stepTimer = now; return; }

    // pick lowest f
    openSet.sort((a, b) => a.f - b.f);
    const cur = openSet.shift();

    if (cur === endNode) {
      // trace path
      let p = cur;
      while (p) { pathNodes.push(p); p = p.parent; }
      pathNodes.reverse();
      phase = "reveal"; stepTimer = now; revealIdx = 0;
      return;
    }

    if (cur !== startNode) { cur.state = "closed"; cur.stateT = now; }

    for (const { node: nb, cost } of cur.neighbours) {
      if (nb.wall || nb.state === "closed") continue;
      const tentG = cur.g + cost;
      if (tentG < nb.g) {
        nb.parent = cur;
        nb.g = tentG;
        nb.h = heuristic(nb, endNode);
        nb.f = nb.g + nb.h;
        if (!openSet.includes(nb)) {
          openSet.push(nb);
          if (nb !== endNode) { nb.state = "open"; nb.stateT = now; }
        }
      }
    }
  }

  let revealIdx = 0;
  function stepReveal(now) {
    if (now - stepTimer < 55) return;
    stepTimer = now;
    if (revealIdx < pathNodes.length) {
      const n = pathNodes[revealIdx];
      n.state = "path"; n.stateT = now;
      revealIdx++;
    } else {
      phase = "pause"; stepTimer = now;
    }
  }

  /* --- static layer: idle edges + idle dots, drawn once per graph --- */
  let base = null;
  function renderBase() {
    base = document.createElement("canvas");
    base.width = canvas.width; base.height = canvas.height;
    const b = base.getContext("2d");

    // all idle edges in ONE path, one stroke call
    b.beginPath();
    for (const n of nodes) {
      if (n.wall) continue;
      for (const { node: nb } of n.neighbours) {
        if (nb.wall || nb.col < n.col || (nb.col === n.col && nb.row < n.row)) continue;
        b.moveTo(n.x, n.y); b.lineTo(nb.x, nb.y);
      }
    }
    b.strokeStyle = COL.edge; b.lineWidth = 0.6; b.stroke();

    // idle dots in one path, one fill call
    b.beginPath();
    for (const n of nodes) {
      if (n.wall) continue;
      b.moveTo(n.x + 2.2, n.y);
      b.arc(n.x, n.y, 2.2, 0, Math.PI * 2);
    }
    b.fillStyle = COL.node; b.fill();
  }

  /* --- drawing --- */
  function draw(now) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (base) ctx.drawImage(base, 0, 0);

    // path edges (few) get a glow stroke
    ctx.beginPath();
    for (let i = 1; i < pathNodes.length; i++) {
      const a = pathNodes[i - 1], c = pathNodes[i];
      if (a.state !== "path" || c.state !== "path") continue;
      ctx.moveTo(a.x, a.y); ctx.lineTo(c.x, c.y);
    }
    ctx.strokeStyle = COL.pathGlow; ctx.lineWidth = 2.5; ctx.stroke();

    // only active nodes are redrawn each frame
    for (const n of nodes) {
      if (n.wall || n.state === "idle") continue;
      const age = n.stateT ? Math.max(0, Math.min((now - n.stateT) / 300, 1)) : 1;
      let r = 2.2, col = COL.node, glow = false;

      switch (n.state) {
        case "open":   col = COL.open;   r = 2.8 + age * 0.6; break;
        case "closed": col = COL.closed; r = 2.2; break;
        case "path":   col = COL.path;   r = 3.5 + Math.sin(now / 400 + n.col) * 0.5; glow = true; break;
        case "start":  col = COL.start;  r = 5; glow = true; break;
        case "end":    col = COL.end;    r = 5; glow = true; break;
      }

      const rr = Math.max(0, r * age);      // never negative
      if (!rr) continue;
      if (glow) { ctx.shadowColor = col; ctx.shadowBlur = 12; }
      ctx.beginPath();
      ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  /* --- main loop --- */
  let running = true;
  function loop(now) {
    if (!running) return;
    try {
      switch (phase) {
        case "search": stepSearch(now); break;
        case "reveal": stepReveal(now); break;
        case "pause":
          if (now - stepTimer > PAUSE_MS) {
            // restart with new walls and new endpoints
            buildGraph();
            resetSearch();
          }
          break;
      }
      draw(now);
    } catch (e) {
      // a decorative background must never take the page down
      phase = "pause"; stepTimer = now;
    }
    requestAnimationFrame(loop);
  }

  /* --- resize --- */
  function resize() {
    const doc = document.documentElement;
    const w = doc.clientWidth  || window.innerWidth  || 800;
    const h = Math.max(doc.scrollHeight, doc.clientHeight, window.innerHeight || 600);
    canvas.width  = w;
    canvas.height = h;
    canvas.style.height = h + "px";
    cols = Math.max(3, Math.floor(w / SPACING) - 1);
    rows = Math.max(3, Math.floor(h / SPACING) - 1);
    buildGraph();
    resetSearch();
  }

  // Debounced resize
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 200);
  });

  // Also resize when content changes height (e.g. opening a tab)
  let lastH = 0;
  setInterval(() => {
    const h = document.documentElement.scrollHeight;
    if (h !== lastH) { lastH = h; resize(); }
  }, 1500);

  // Respect reduced motion
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    running = false;
    canvas.style.display = "none";
    return;
  }

  resize();
  requestAnimationFrame(loop);
})();
