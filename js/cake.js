/* ==========================================================================
   DANIE'S ARCADE - Cake Bakery (js/cake.js)
   The other player (Nikko or Danie) orders a cake; you bake it step by step:
   Order > Base > Bake > Fill & Stack > Coat > Icing > Decorate > Serve
   Every step has its own sound effects. Edit the data lists below to add
   more flavors, fillings, coatings, colors, toppings or plates.
   ========================================================================== */
(() => {
  "use strict";
  const CW = 160, CH = 130, CX = 80, BY = 104, LH = 12; // canvas size, center x, cake bottom y, layer height

  /* ---------- 1. DATA: all the choices ---------- */
  const FLAVORS = [["Vanilla", "#f3dc9c"], ["Chocolate", "#6b3e26"], ["Red Velvet", "#b0273a"], ["Strawberry", "#f29bb0"],
    ["Matcha", "#9bc46b"], ["Lemon", "#f6e05e"], ["Carrot", "#e0903a"], ["Blueberry", "#7d7bd6"], ["Ube", "#a07ad0"],
    ["Coffee", "#a37a55"], ["Funfetti", "#f7e7b5", "fun"], ["Cookies & Cream", "#d9d2dc", "cc"]];
  const FILLINGS = [["None", null], ["Vanilla Cream", "#fff6e0"], ["Strawberry Jam", "#d6405a"], ["Ganache", "#4a2a1a"],
    ["Custard", "#f9d96a"], ["Blueberry Jam", "#5a4fa3"], ["Lemon Curd", "#f4e04a"], ["Caramel", "#c4822c"], ["Matcha Cream", "#a9d38b"]];
  const COATS = ["Buttercream", "Whipped Cream", "Ganache", "Fondant", "Cream Cheese", "Mirror Glaze", "Naked"];
  const COLORS = [["White", "#fff6e8"], ["Cream", "#f3e3c0"], ["Pink", "#f4a6c0"], ["Hot Pink", "#e0709a"], ["Red", "#c4424a"],
    ["Orange", "#f0914a"], ["Yellow", "#f6d860"], ["Mint", "#9ad9a8"], ["Green", "#5fae5a"], ["Sky", "#8fd0ee"], ["Blue", "#5b8fd6"],
    ["Lilac", "#a99be0"], ["Purple", "#7a5ac0"], ["Chocolate", "#6b4030"], ["Charcoal", "#2d2840"], ["Gold", "#e5b84a"]];
  const SIZES = [["Small", 60], ["Medium", 76], ["Large", 92]];
  const PLATES = [["White", "#f6efdc"], ["Gold", "#f2b934"], ["Pink", "#f4a6c0"], ["Mint", "#9ad9a8"], ["Lilac", "#9588d2"], ["Wood", "#b07a4b"]];
  const MSGS = ["Happy Birthday!", "Congrats!", "I love you", "Thank you", "Good luck!", "Miss you", "Sorry!"];
  const TIPS = ["Star", "Dot", "Shell", "Ruffle", "Rosette", "Leaf"];
  const TIP_PAT = { // a = main color, b = darker, c = lighter
    Star: ["..a..", ".aca.", "aacaa", ".aba.", "..a.."],
    Dot: [".aa.", "acaa", "aaab", ".bb."],
    Shell: [".aaaa.", "acaaab", "abbbb.", "..bb.."],
    Ruffle: ["a.a.a.a", ".acaca.", "..bbb.."],
    Rosette: [".aaaaa.", "acbbbca", "abcacba", ".abbba.", "..aaa.."],
    Leaf: ["..aa..", ".acaaa", "aaabaa", ".bbbb.", "..b..."]
  };
  const PAL = { W: "#f6efdc", H: "#ffffff", G: "#f2b934", g: "#c99218", Y: "#ffe27a", R: "#b0393f", r: "#85252a", L: "#9588d2",
    D: "#594fa3", P: "#f4a6c0", p: "#e0709a", B: "#b07a4b", b: "#7a4f30", O: "#e8833a", N: "#5fae5a", n: "#3b7d3e", T: "#6ec6e8", E: "#b8b4d6" };
  const TOPS = [
    ["Strawberry", ["..nn..", ".RRRR.", "RRWRRR", "RRRRWR", ".RRRR.", "..RR.."]],
    ["Cherry", ["..nn.", ".n...", ".RRR.", "RRHRR", "RRRRR", ".RRR."]],
    ["Blueberry", [".DD.", "DEDD", "DDDD", ".DD."]],
    ["Raspberry", [".RpR.", "RpRpR", ".RpR."]],
    ["Kiwi", [".nnnn.", "nNWWNn", "nWWWWn", "nNWWNn", ".nnnn."]],
    ["Lemon Slice", [".gggg.", "gYWYWg", "gWYWYg", ".gggg."]],
    ["Mint Leaf", [".Nn.", "NNNn", ".NNn", "..N."]],
    ["Flower", [".P.P.", "PPPPP", "PPYPP", "PPPPP", ".P.P."]],
    ["Daisy", [".H.H.", "HHHHH", "HHGHH", "HHHHH", ".H.H."]],
    ["Rose", ["..rr..", ".rRRr.", "rRrRRr", "rRRrRr", ".rRRr.", "..rr.."]],
    ["Star", ["..G..", "GGYGG", ".GGG.", "GG.GG"]],
    ["Heart", [".R.R.", "RRRRR", "RRRRR", ".RRR.", "..R.."]],
    ["Macaron", [".PPPP.", "PPPPPP", "HHHHHH", "pppppp", ".pppp."]],
    ["Candle", [".Y.", ".O.", "PHP", "PHP", "PHP", "PHP"]],
    ["Sprinkles", ["R..Y.", ".T..P", "..G..", "P..R.", ".Y..T"]],
    ["Choco Chunk", ["bbbb", "bBbb", "bbbb"]],
    ["Cookie", [".GG.", "GbGG", "GGbG", ".GG."]],
    ["Gold Flakes", ["G..Y.", ".Y..G", "..G.."]],
    ["Marshmallow", ["PPPP", "PHHP", "PPPP"]],
    ["Gummy Bear", [".R.R.", ".RRR.", "RRRRR", ".RRR.", ".R.R."]]
  ];
  const STEPS = ["Order", "Pick your base", "Bake", "Fill & stack", "Coat", "Icing", "Decorate", "Serve"];

  /* ---------- 2. HELPERS ---------- */
  const $ = (id) => document.getElementById(id);
  const ri = (n) => Math.floor(Math.random() * n);
  const pick = (a) => a[ri(a.length)];
  const shade = (hex, amt) => {
    const n = parseInt(hex.slice(1), 16);
    return "#" + [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.max(0, Math.min(255, v + amt)).toString(16).padStart(2, "0")).join("");
  };
  const hash = (x, y) => { let h = (x * 374761393 + y * 668265263) ^ (x * y); h = (h ^ (h >> 13)) * 1274126177; return ((h ^ (h >> 16)) >>> 0) / 4294967295; };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  const mkCanvas = (w, h) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
  const sfx = (name) => Arcade.Sound[name] && Arcade.Sound[name]();

  const cv = $("ck-canvas"), ctx = cv.getContext("2d");
  const P = $("ck-panel"), nextBtn = $("ck-next");
  const coatCv = mkCanvas(CW, CH), coatCx = coatCv.getContext("2d");
  const maskCv = mkCanvas(CW, CH), maskCx = maskCv.getContext("2d");
  const tmpCv = mkCanvas(CW, CH), tmpCx = tmpCv.getContext("2d");

  /* ---------- 3. STATE ---------- */
  const S = {};
  function reset() {
    Object.assign(S, { step: 0, free: false, order: null, flavor: 0, layers: 3, size: 1, filling: 0, tip: 0, iceColor: 3,
      dollops: [], tops: [], msg: "", msgColor: 13, plate: 0, show: 3, topSel: 0 });
    S.bake = { phase: 0, prog: 0, heat: 0, tint: 0, running: false, quality: "golden" };
    S.coat = { type: 0, color: 2, done: false, cells: new Set() };
    maskCx.clearRect(0, 0, CW, CH);
    newOrder();
    go(0);
  }
  const baker = () => (window.ArcadeProfile ? ArcadeProfile.getDisplayName() : "Danie");
  const requester = () => (baker() === "Danie" ? "Nikko" : "Danie");
  const geo = () => { const w = SIZES[S.size][1]; return { w, n: S.layers, left: CX - w / 2, top: BY - S.layers * LH }; };

  function newOrder() {
    const layers = pick([1, 2, 2, 3, 3, 3, 4, 4, 5]);
    const tops = [];
    while (tops.length < 2) { const t = ri(TOPS.length); if (!tops.includes(t)) tops.push(t); }
    S.order = { flavor: ri(FLAVORS.length), layers, filling: layers > 1 ? 1 + ri(FILLINGS.length - 1) : 0,
      coat: ri(COATS.length), color: ri(COLORS.length), tops, msg: Math.random() < 0.6 ? pick(MSGS) : "" };
  }
  function orderText(o) {
    const lay = o.layers === 1 ? "1 layer" : o.layers + " layers";
    return `${FLAVORS[o.flavor][0]}, ${lay}${o.filling ? ", " + FILLINGS[o.filling][0] + " filling" : ""}, ` +
      `${COLORS[o.color][0]} ${COATS[o.coat]}, topped with ${TOPS[o.tops[0]][0]} & ${TOPS[o.tops[1]][0]}` + (o.msg ? `, saying "${o.msg}"` : "");
  }

  /* ---------- 4. DRAWING ---------- */
  const bg = mkCanvas(CW, CH);
  (function buildBg() {
    const c = bg.getContext("2d");
    ["#1c1239", "#231846", "#2b1f56", "#34276a", "#3c2c73"].forEach((col, i) => { c.fillStyle = col; c.fillRect(0, i * 22, CW, 22); });
    c.fillStyle = "#3d316b";
    for (let y = 8; y < BY; y += 12) for (let x = (y / 12 % 2) * 8; x < CW; x += 16) c.fillRect(x, y, 2, 2);
    c.fillStyle = "#594fa3"; c.fillRect(120, 16, 28, 32); c.fillStyle = "#140e2b"; c.fillRect(122, 18, 24, 28);
    c.fillStyle = "#f6efdc"; c.fillRect(131, 24, 7, 7); c.fillStyle = "#140e2b"; c.fillRect(134, 23, 6, 6);
    c.fillStyle = "#7a4f30"; c.fillRect(0, BY + 5, CW, CH); c.fillStyle = "#b07a4b"; c.fillRect(0, BY + 5, CW, 2);
    c.fillStyle = "#5a3a24"; for (let x = 0; x < CW; x += 20) c.fillRect(x, BY + 8, 1, CH);
  })();

  function drawSpr(rows, cx, cy) {
    const h = rows.length, w = rows[0].length;
    rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const f = PAL[row[x]]; if (f) { ctx.fillStyle = f; ctx.fillRect(Math.round(cx - w / 2) + x, Math.round(cy - h / 2) + y, 1, 1); } } });
  }
  function drawPat(c, pat, cx, cy, col) {
    const m = { a: col, b: shade(col, -40), c: shade(col, 45) }, h = pat.length, w = pat[0].length;
    pat.forEach((row, y) => { for (let x = 0; x < row.length; x++) { const f = m[row[x]]; if (f) { c.fillStyle = f; c.fillRect(Math.round(cx - w / 2) + x, Math.round(cy - h / 2) + y, 1, 1); } } });
  }

  function drawPlate(g) {
    const pc = PLATES[S.plate][1], pw = g.w + 22, x = CX - pw / 2;
    ctx.fillStyle = pc; ctx.fillRect(x, BY, pw, 3);
    ctx.fillStyle = shade(pc, 45); ctx.fillRect(x, BY, pw, 1);
    ctx.fillStyle = shade(pc, -40); ctx.fillRect(x + 3, BY + 3, pw - 6, 2);
    if (S.plate === 5) { ctx.fillStyle = shade(pc, -25); for (let i = 6; i < pw - 6; i += 9) ctx.fillRect(x + i, BY + 1, 5, 1); }
  }

  function drawLayers(g, show) {
    const fl = FLAVORS[S.flavor], base = shade(fl[1], S.bake.tint), fill = FILLINGS[S.filling][1];
    for (let i = 0; i < Math.min(show, g.n); i++) {
      const y = BY - (i + 1) * LH;
      ctx.fillStyle = base; ctx.fillRect(g.left, y, g.w, LH);
      ctx.fillStyle = shade(base, 26); ctx.fillRect(g.left, y, g.w, 1);
      ctx.fillStyle = shade(base, -32); ctx.fillRect(g.left, y + LH - 1, g.w, 1);
      for (let x = 0; x < g.w; x += 2) for (let yy = 2; yy < LH - 1; yy += 2) {
        const h = hash(x + i * 97, yy);
        if (h < 0.18) { ctx.fillStyle = shade(base, h < 0.09 ? -24 : 24); ctx.fillRect(g.left + x, y + yy, 1, 1); }
        else if (fl[2] && h > 0.93) { ctx.fillStyle = fl[2] === "fun" ? ["#e0709a", "#6ec6e8", "#f2b934", "#5fae5a"][Math.floor(h * 1000) % 4] : "#3a2a3a"; ctx.fillRect(g.left + x, y + yy, 1, 1); }
      }
    }
    if (fill) for (let i = 1; i < Math.min(show, g.n); i++) { ctx.fillStyle = fill; ctx.fillRect(g.left - 1, BY - i * LH - 1, g.w + 2, 3); }
  }

  function paintCoat(c, g, type, col) {
    c.clearRect(0, 0, CW, CH);
    const l = g.left - 2, t = g.top - 3, w = g.w + 4, h = BY + 1 - t, hi = shade(col, 38), lo = shade(col, -38);
    c.save(); if (type === 6) c.globalAlpha = 0.55; c.fillStyle = col; c.fillRect(l, t, w, h); c.restore();
    c.fillStyle = hi; c.fillRect(l, t, w, 2);
    c.fillStyle = lo; c.fillRect(l, BY - 1, w, 2);
    for (let x = 0; x < w; x++) {
      const r = hash(x, type + 3);
      if (type === 0 && x % 3 === 0) { c.globalAlpha = 0.3; c.fillStyle = lo; c.fillRect(l + x, t + 3, 1, h - 5); c.globalAlpha = 1; }
      if (type === 1) { if (x % 4 < 3) { c.fillStyle = hi; c.fillRect(l + x, t - 1, 1, 1); } if (r < 0.12) { c.fillStyle = hi; c.fillRect(l + x, t + 3 + (Math.floor(r * 800) % (h - 6)), 2, 1); } }
      if (type === 2 && x % 4 < 3) { c.fillStyle = lo; c.fillRect(l + x, t + 2, 1, 2 + Math.floor(hash(Math.floor(x / 4), 9) * 12)); }
      if (type === 4 && r < 0.2) { c.fillStyle = r < 0.1 ? lo : hi; c.fillRect(l + x, t + 3 + (Math.floor(r * 2000) % (h - 6)), 1, 1); }
      if (type === 5 && x % 11 === 0) { c.globalAlpha = 0.4; c.fillStyle = "#fff"; for (let k = 0; k < h - 4; k++) c.fillRect(l + x + Math.floor(k / 3), t + 2 + k, 1, 1); c.globalAlpha = 1; }
    }
    if (type === 3) { c.fillStyle = hi; c.fillRect(l, t, 1, h); c.fillStyle = lo; c.fillRect(l + w - 1, t, 1, h); }
  }
  const redrawCoat = () => paintCoat(coatCx, geo(), S.coat.type, COLORS[S.coat.color][1]);

  function coverage() {
    const g = geo(), x0 = Math.floor((g.left - 2) / 6), x1 = Math.floor((g.left + g.w + 2) / 6), y0 = Math.floor((g.top - 3) / 6), y1 = Math.floor(BY / 6);
    let n = 0;
    S.coat.cells.forEach((k) => { const [x, y] = k.split(",").map(Number); if (x >= x0 && x <= x1 && y >= y0 && y <= y1) n++; });
    return Math.min(1, n / ((x1 - x0 + 1) * (y1 - y0 + 1)));
  }

  function drawMessage(g) {
    if (!S.msg.trim()) return;
    let size = 7;
    ctx.font = `bold ${size}px "Pixelify Sans", monospace`;
    while (ctx.measureText(S.msg).width > g.w - 4 && size > 4) { size--; ctx.font = `bold ${size}px "Pixelify Sans", monospace`; }
    const col = COLORS[S.msgColor][1];
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.lineJoin = "round"; ctx.lineWidth = 2;
    ctx.strokeStyle = shade(col, -70); ctx.strokeText(S.msg, CX, g.top + 7);
    ctx.fillStyle = col; ctx.fillText(S.msg, CX, g.top + 7);
  }

  function drawCake(t) {
    const g = geo();
    drawPlate(g);
    drawLayers(g, S.step === 3 ? S.show : g.n);
    if (S.step > 4 || S.coat.done) ctx.drawImage(coatCv, 0, 0);
    else if (S.step === 4 && S.coat.cells.size) {
      tmpCx.globalCompositeOperation = "source-over"; tmpCx.clearRect(0, 0, CW, CH); tmpCx.drawImage(coatCv, 0, 0);
      tmpCx.globalCompositeOperation = "destination-in"; tmpCx.drawImage(maskCv, 0, 0);
      ctx.drawImage(tmpCv, 0, 0);
    }
    S.dollops.forEach((d) => drawPat(ctx, TIP_PAT[TIPS[d.tip]], d.x, d.y, COLORS[d.color][1]));
    drawMessage(g);
    S.tops.forEach((o) => drawSpr(TOPS[o.t][1], o.x, o.y));
    if (S.step === 7) for (let i = 0; i < 14; i++) {
      const a = Math.sin(t * 3 + i * 1.7);
      if (a > 0.55) { const x = 20 + hash(i, 5) * 120, y = 10 + hash(i, 9) * 90; ctx.fillStyle = "#fff"; ctx.fillRect(x, y - 1, 1, 3); ctx.fillRect(x - 1, y, 3, 1); }
    }
  }

  function drawBake(t) {
    const b = S.bake, fl = FLAVORS[S.flavor][1], batter = shade(fl, 22), n = S.layers;
    const pw = Math.min(30, Math.floor((CW - 24) / n) - 4), tw = n * pw + (n - 1) * 4, sx = Math.round((CW - tw) / 2);
    if (b.phase === 0) {
      ctx.fillStyle = "#f6efdc"; ctx.fillRect(46, 62, 68, 34); ctx.fillRect(54, 96, 52, 4);
      ctx.fillStyle = "#e6dcc3"; ctx.fillRect(46, 92, 68, 4);
      ctx.fillStyle = batter; ctx.fillRect(50, 58, 60, 10);
      ctx.fillStyle = shade(batter, 25); ctx.fillRect(50, 58, 60, 1);
      const a = b.prog * 60 + t * 6;
      ctx.fillStyle = "#b8b4d6"; ctx.fillRect(79, 24, 3, 38);
      for (let k = 0; k < 4; k++) { ctx.fillRect(80 + Math.round(Math.cos(a + k * 1.57) * 22), 62 + Math.round(Math.sin(a + k * 1.57) * 3), 3, 2); }
    } else if (b.phase === 1) {
      ctx.fillStyle = "#f6efdc"; ctx.fillRect(58, 8, 44, 14); ctx.fillStyle = batter; ctx.fillRect(60, 8, 40, 3);
      const cur = Math.min(n - 1, Math.floor(b.prog * n));
      if (b.pouring) { ctx.fillStyle = batter; ctx.fillRect(sx + cur * (pw + 4) + Math.floor(pw / 2) - 1, 22, 2, 76 - 22); }
      for (let i = 0; i < n; i++) {
        const x = sx + i * (pw + 4), f = Math.max(0, Math.min(1, b.prog * n - i));
        ctx.fillStyle = "#8a86a0"; ctx.fillRect(x, 76, pw, 22); ctx.fillStyle = "#4b4668"; ctx.fillRect(x + 2, 78, pw - 4, 20);
        ctx.fillStyle = batter; ctx.fillRect(x + 2, 98 - Math.round(f * 18), pw - 4, Math.round(f * 18));
      }
    } else {
      ctx.fillStyle = "#594fa3"; ctx.fillRect(20, 22, 120, 82); ctx.fillStyle = "#3d316b"; ctx.fillRect(20, 22, 120, 6);
      [40, 80, 120].forEach((x) => { ctx.fillStyle = "#f2b934"; ctx.fillRect(x - 2, 24, 4, 3); });
      ctx.fillStyle = "#1f1740"; ctx.fillRect(30, 34, 100, 64);
      const hot = b.running, glow = hot ? (Math.sin(t * 12) > 0 ? "#e8833a" : "#f2b934") : "#4b3a5a";
      ctx.fillStyle = glow; ctx.globalAlpha = hot ? 0.45 : 0.25; ctx.fillRect(32, 36, 96, 60); ctx.globalAlpha = 1;
      ctx.fillStyle = "#8a86a0"; ctx.fillRect(32, 84, 96, 2);
      const tint = b.phase === 3 ? b.tint : bakeTint(b.heat), pc = b.heat < 4 && b.phase === 2 ? batter : shade(fl, tint);
      for (let i = 0; i < n; i++) { const x = sx + i * (pw + 4); ctx.fillStyle = pc; ctx.fillRect(x, 70, pw, 14); ctx.fillStyle = shade(pc, 28); ctx.fillRect(x, 70, pw, 2); }
    }
  }
  const bakeTint = (heat) => (heat < 52 ? Math.round((52 - heat) * 0.7) : heat > 76 ? -Math.round((heat - 76) * 2) : 0);

  function render(t) {
    ctx.clearRect(0, 0, CW, CH);
    ctx.drawImage(bg, 0, 0);
    for (let i = 0; i < 10; i++) { // twinkling fairy lights
      const x = 8 + i * 16, y = 3 + Math.round(Math.sin((i / 9) * Math.PI) * 5);
      ctx.fillStyle = "#3d316b"; ctx.fillRect(x - 8, y, 16, 1);
      ctx.globalAlpha = 0.55 + 0.45 * Math.sin(t * 2 + i); ctx.fillStyle = ["#f2b934", "#f4a6c0", "#6ec6e8", "#9ad9a8", "#e0709a"][i % 5]; ctx.fillRect(x, y + 1, 2, 3); ctx.globalAlpha = 1;
    }
    if (S.step === 2) drawBake(t);
    else if (S.step <= 1) { const g = geo(); drawPlate(g); drawLayers(g, g.n); }
    else drawCake(t);
  }

  /* ---------- 5. PANEL UI ---------- */
  function chips(label, items, get, set, render) {
    const box = el("div", "ck-group"); box.appendChild(el("h3", "ck-label", label));
    const row = el("div", "ck-chips");
    const sync = () => [...row.children].forEach((c, i) => c.setAttribute("aria-pressed", String(get() === i)));
    items.forEach((it, i) => {
      const b = el("button", "ck-chip"); b.type = "button"; render(b, it, i);
      b.onclick = () => { set(i); sync(); sfx("snap"); }; row.appendChild(b);
    });
    sync(); box.appendChild(row); P.appendChild(box);
  }
  const swatch = (b, it, name) => { const i = el("i"); i.style.background = it; b.appendChild(i); b.appendChild(document.createTextNode(name)); };
  const colorRender = (b, it) => swatch(b, it[1], it[0]);
  const note = (t) => P.appendChild(el("p", "ck-note", t));
  function actions(list) {
    const row = el("div", "ck-actions");
    list.forEach(([t, fn, cls]) => { const b = el("button", "pixel-btn pixel-btn--sm " + (cls || ""), t); b.type = "button"; b.onclick = () => { sfx("click"); fn(); }; row.appendChild(b); });
    P.appendChild(row);
  }
  function previewCanvas(rows, pal) {
    const c = mkCanvas(rows[0].length, rows.length), x = c.getContext("2d");
    rows.forEach((r, y) => { for (let i = 0; i < r.length; i++) { const f = pal(r[i]); if (f) { x.fillStyle = f; x.fillRect(i, y, 1, 1); } } });
    return c;
  }

  let timer = null;
  function go(step) {
    S.step = step; clearInterval(timer); P.innerHTML = "";
    $("ck-step").textContent = `Step ${step + 1} of ${STEPS.length}: ${STEPS[step]}`;
    $("ck-order").textContent = S.order && step > 0 && step < 7 ? `${requester()}'s order: ${orderText(S.order)}` : "";
    nextBtn.hidden = step === 0 || step === 7;
    nextBtn.disabled = false;
    [bOrder, bBase, bBake, bFill, bCoat, bIce, bDecor, bServe][step]();
  }
  nextBtn.onclick = () => { sfx("click"); go(S.step + 1); };

  function bOrder() {
    const o = S.order;
    const bubble = el("div", "ck-bubble");
    bubble.appendChild(el("strong", "", `${requester()} says:`));
    bubble.appendChild(el("p", "", `Hi ${baker()}! Could you bake me a cake? ${orderText(o)}. Thank you!`));
    P.appendChild(bubble);
    actions([["Accept order", () => { S.free = false; go(1); }, "pixel-btn--gold"],
      ["Different order", () => { newOrder(); go(0); }, "pixel-btn--lilac"],
      ["Free bake", () => { S.free = true; S.order = null; go(1); }, ""]]);
  }

  function bBase() {
    note(S.free ? "Free bake: make anything you like!" : "Pick the sponge, how many layers, and how big.");
    chips("Sponge flavor", FLAVORS, () => S.flavor, (i) => (S.flavor = i), colorRender);
    chips("Layers", [1, 2, 3, 4, 5], () => S.layers - 1, (i) => { S.layers = i + 1; S.show = S.layers; }, (b, it) => (b.textContent = it));
    chips("Size", SIZES, () => S.size, (i) => (S.size = i), (b, it) => (b.textContent = it[0]));
  }

  /* --- Bake: stir, pour, bake --- */
  let lastSfx = 0;
  const throttle = (ms) => { const n = performance.now(); if (n - lastSfx < ms) return false; lastSfx = n; return true; };
  function addStir(d) {
    const b = S.bake; if (S.step !== 2 || b.phase !== 0) return;
    b.prog = Math.min(1, b.prog + d); if (throttle(110)) sfx("whisk");
    $("ck-bar") && ($("ck-bar").style.width = b.prog * 100 + "%");
    if (b.prog >= 1) { b.phase = 1; b.prog = 0; sfx("sparkle"); bBake(); }
  }
  function bBake() {
    const b = S.bake; P.innerHTML = ""; nextBtn.disabled = b.phase !== 3;
    const bar = (id, zone) => { const m = el("div", "ck-meter"); if (zone) { const z = el("div", "ck-zone"); m.appendChild(z); } const f = el("div", "ck-fill"); f.id = id; m.appendChild(f); P.appendChild(m); };
    if (b.phase === 0) {
      note("Stir the batter! Drag over the picture, or tap Stir.");
      bar("ck-bar"); actions([["Stir", () => addStir(0.08), "pixel-btn--gold"]]);
    } else if (b.phase === 1) {
      note("Hold the button to pour batter into the pans.");
      bar("ck-bar");
      const btn = el("button", "pixel-btn pixel-btn--gold ck-wide", "Hold to pour"); btn.type = "button";
      const on = (e) => { e.preventDefault(); b.pouring = true; }, off = () => (b.pouring = false);
      btn.addEventListener("pointerdown", on); ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => btn.addEventListener(ev, off));
      P.appendChild(btn);
    } else if (b.phase === 2) {
      note(b.running ? "Watch the heat. Take it out in the golden zone!" : "Pans are ready. Pop them in the oven.");
      bar("ck-bar", true);
      const btn = el("button", "pixel-btn pixel-btn--gold ck-wide", b.running ? "Take it out!" : "Into the oven"); btn.type = "button";
      btn.onclick = () => { if (!b.running) { b.running = true; sfx("click"); bBake(); } else takeOut(); };
      P.appendChild(btn);
    } else {
      const q = { golden: "Perfectly golden!", under: "A little underbaked, but still tasty.", burnt: "Oops, a bit toasty!" }[b.quality];
      note(q + " The sponge is done. On to stacking.");
    }
  }
  function takeOut() {
    const b = S.bake; if (!b.running) return;
    b.running = false; b.tint = bakeTint(b.heat); b.quality = b.tint === 0 ? "golden" : b.heat < 52 ? "under" : "burnt";
    b.phase = 3; sfx("ding"); bBake();
  }

  function bFill() {
    S.show = 0;
    if (S.layers === 1) { S.filling = 0; S.show = 1; note("One layer, so no filling needed. Nice and simple!"); return; }
    note("Stack the layers and choose what goes in between.");
    chips("Filling", FILLINGS, () => S.filling, (i) => (S.filling = i), (b, it) => (it[1] ? swatch(b, it[1], it[0]) : (b.textContent = it[0])));
    timer = setInterval(() => { S.show++; sfx("thunk"); if (S.show >= S.layers) clearInterval(timer); }, 420);
  }

  function bCoat() {
    redrawCoat();
    note(S.coat.done ? "Smooth! You can still change the coating." : "Pick a coating and color, then drag over the cake to spread it.");
    chips("Coating", COATS, () => S.coat.type, (i) => { S.coat.type = i; redrawCoat(); }, (b, it) => (b.textContent = it));
    chips("Color", COLORS, () => S.coat.color, (i) => { S.coat.color = i; redrawCoat(); }, colorRender);
    const m = el("div", "ck-meter"); const f = el("div", "ck-fill"); f.id = "ck-cover"; m.appendChild(f); P.appendChild(m);
    nextBtn.disabled = !S.coat.done;
  }
  function paintMask(p) {
    if (S.coat.done) return;
    maskCx.fillStyle = "#000"; maskCx.fillRect(Math.round(p.x) - 6, Math.round(p.y) - 6, 12, 12);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) S.coat.cells.add(`${Math.floor((p.x + dx * 4) / 6)},${Math.floor((p.y + dy * 4) / 6)}`);
    if (throttle(100)) sfx("scrape");
    const c = coverage(); $("ck-cover").style.width = c * 100 + "%";
    if (c >= 0.88) { S.coat.done = true; $("ck-cover").style.width = "100%"; nextBtn.disabled = false; sfx("sparkle"); }
  }

  /* --- Icing --- */
  function addDollop(x, y) {
    if (S.dollops.length > 160) return;
    S.dollops.push({ x: Math.round(x), y: Math.round(y), tip: S.tip, color: S.iceColor });
  }
  function pipeRow(y) {
    const g = geo(); let x = g.left + 3;
    const iv = setInterval(() => {
      if (x > g.left + g.w - 3 || S.step !== 5) return clearInterval(iv);
      addDollop(x, y); sfx("squish"); x += 6;
    }, 55);
  }
  function bIce() {
    note("Choose a tip and color. Tap or drag on the cake to pipe, or use a ready-made border.");
    chips("Piping tip", TIPS, () => S.tip, (i) => (S.tip = i), (b, it, i) => { const c = previewCanvas(TIP_PAT[it], (ch) => ({ a: "#f4a6c0", b: "#c46a8c", c: "#ffd5e4" }[ch])); b.appendChild(c); b.appendChild(document.createTextNode(it)); });
    chips("Icing color", COLORS, () => S.iceColor, (i) => (S.iceColor = i), colorRender);
    const g = geo();
    actions([["Top border", () => pipeRow(g.top)], ["Bottom border", () => pipeRow(BY - 3)],
      ["Layer lines", () => { for (let i = 1; i < g.n; i++) setTimeout(() => pipeRow(BY - i * LH), (i - 1) * 420); }],
      ["Undo", () => S.dollops.pop(), "pixel-btn--lilac"], ["Clear", () => (S.dollops = []), "pixel-btn--lilac"]]);
  }

  /* --- Decorate --- */
  function stamp(p) {
    const g = geo(); if (S.tops.length > 70) return;
    S.tops.push({ t: S.topSel, x: Math.round(Math.max(g.left - 6, Math.min(g.left + g.w + 6, p.x))), y: Math.round(Math.max(g.top - 16, Math.min(BY - 2, p.y))) });
    sfx("place");
  }
  function bDecor() {
    note("Tap or drag on the cake to place toppings. Add a message and pick a plate too.");
    chips("Toppings", TOPS, () => S.topSel, (i) => (S.topSel = i), (b, it) => { const c = previewCanvas(it[1], (ch) => PAL[ch]); b.appendChild(c); b.appendChild(document.createTextNode(it[0])); });
    const box = el("div", "ck-group"); box.appendChild(el("h3", "ck-label", "Message on the cake"));
    const inp = el("input", "ck-input"); inp.maxLength = 18; inp.placeholder = "Write something sweet"; inp.value = S.msg;
    inp.oninput = () => { S.msg = inp.value; }; box.appendChild(inp); P.appendChild(box);
    chips("Message color", COLORS, () => S.msgColor, (i) => (S.msgColor = i), colorRender);
    chips("Plate", PLATES, () => S.plate, (i) => (S.plate = i), colorRender);
    actions([["Undo", () => S.tops.pop(), "pixel-btn--lilac"], ["Clear toppings", () => (S.tops = []), "pixel-btn--lilac"],
      ["Serve the cake", () => go(7), "pixel-btn--gold"]]);
  }

  /* --- Serve --- */
  function grade() {
    const o = S.order, r = [], add = (ok, label, pts) => r.push([ok, label, pts]);
    add(S.flavor === o.flavor, `${FLAVORS[o.flavor][0]} sponge`, 20);
    add(S.layers === o.layers, `${o.layers} layer${o.layers > 1 ? "s" : ""}`, 15);
    add(S.filling === o.filling, o.filling ? `${FILLINGS[o.filling][0]} filling` : "No filling", 10);
    add(S.coat.type === o.coat, `${COATS[o.coat]} coating`, 10);
    add(S.coat.color === o.color, `${COLORS[o.color][0]} coat color`, 10);
    o.tops.forEach((t) => add(S.tops.some((x) => x.t === t), `${TOPS[t][0]} on top`, 7.5));
    if (o.msg) add(S.msg.trim().toLowerCase() === o.msg.toLowerCase(), `Message "${o.msg}"`, 10);
    add(S.bake.quality === "golden", "Golden bake", 10);
    const total = r.reduce((a, x) => a + x[2], 0), got = r.reduce((a, x) => a + (x[0] ? x[2] : 0), 0), pct = Math.round((got / total) * 100);
    return { r, pct, stars: pct >= 85 ? 3 : pct >= 60 ? 2 : 1 };
  }
  function bServe() {
    sfx("tada"); Arcade.launchConfetti();
    let stars = 0;
    if (S.free) {
      P.appendChild(el("div", "ck-bubble", `Fresh from the oven, ${baker()}! What a lovely cake.`));
    } else {
      const g = grade(); stars = g.stars;
      const say = ["Aww, thank you! It's sweet that you tried.", "Yum! This is really good!", "It's exactly what I wanted! Best baker ever!"][stars - 1];
      const b = el("div", "ck-bubble"); b.appendChild(el("strong", "", `${requester()} says: ${"★".repeat(stars)}${"☆".repeat(3 - stars)}`));
      b.appendChild(el("p", "", `${say} (${g.pct}% match)`)); P.appendChild(b);
      const ul = el("ul", "ck-list"); g.r.forEach(([ok, label]) => ul.appendChild(el("li", ok ? "ok" : "no", (ok ? "✓ " : "✗ ") + label))); P.appendChild(ul);
    }
    Arcade.saveData("cake_count", Number(Arcade.loadData("cake_count", 0)) + 1);
    Arcade.saveData("cake_stars", Number(Arcade.loadData("cake_stars", 0)) + stars);
    actions([["Save picture", savePic, "pixel-btn--lilac"], ["Bake another", reset, "pixel-btn--gold"]]);
    const a = el("a", "pixel-btn pixel-btn--sm", "Back to Menu"); a.href = "index.html"; P.lastChild.appendChild(a);
  }
  function savePic() {
    const c = mkCanvas(CW * 4, CH * 4), x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.drawImage(cv, 0, 0, CW * 4, CH * 4);
    const a = document.createElement("a"); a.href = c.toDataURL("image/png"); a.download = "cake.png"; a.click();
  }

  /* ---------- 6. INPUT ---------- */
  let down = false, last = { x: 0, y: 0 }, lastPut = { x: -99, y: -99 };
  const pos = (e) => { const r = cv.getBoundingClientRect(); return { x: ((e.clientX - r.left) / r.width) * CW, y: ((e.clientY - r.top) / r.height) * CH }; };
  function act(p, first) {
    const g = geo();
    if (S.step === 4) paintMask(p);
    else if (S.step === 5 && p.x > g.left && p.x < g.left + g.w && p.y > g.top - 3 && p.y < BY - 2 && (first || Math.hypot(p.x - lastPut.x, p.y - lastPut.y) >= 5)) { addDollop(p.x, p.y); sfx("squish"); lastPut = p; }
    else if (S.step === 6 && (first || Math.hypot(p.x - lastPut.x, p.y - lastPut.y) >= 9)) { stamp(p); lastPut = p; }
  }
  cv.addEventListener("pointerdown", (e) => { down = true; last = pos(e); lastPut = { x: -99, y: -99 }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} act(last, true); });
  cv.addEventListener("pointermove", (e) => {
    const p = pos(e);
    if (S.step === 2 && S.bake.phase === 0 && (down || e.pointerType === "mouse")) addStir(Math.hypot(p.x - last.x, p.y - last.y) / 450);
    else if (down) act(p, false);
    last = p;
  });
  ["pointerup", "pointercancel"].forEach((ev) => cv.addEventListener(ev, () => (down = false)));

  /* ---------- 7. LOOP ---------- */
  let prev = performance.now(), tick = 0;
  function frame(now) {
    const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
    const b = S.bake;
    if (S.step === 2) {
      const bar = $("ck-bar");
      if (b.phase === 1 && b.pouring) {
        b.prog = Math.min(1, b.prog + dt * 0.3); if (throttle(260)) sfx("pour");
        if (b.prog >= 1) { b.pouring = false; b.phase = 2; sfx("sparkle"); bBake(); }
      } else if (b.phase === 2 && b.running) {
        b.heat = Math.min(100, b.heat + dt * 13); tick += dt;
        if (tick > 1) { tick = 0; sfx("tick"); sfx("sizzle"); }
        if (b.heat >= 100) takeOut();
      }
      if (bar && b.phase === 1) bar.style.width = b.prog * 100 + "%";
      if (bar && b.phase === 2) bar.style.width = b.heat + "%";
    }
    render(now / 1000);
    requestAnimationFrame(frame);
  }

  document.addEventListener("DOMContentLoaded", () => {
    Arcade.initTopBar({ title: "Cake Bakery", showHome: true });
    ctx.imageSmoothingEnabled = false;
    window.addEventListener("arcade:playerchange", reset);
    reset();
    requestAnimationFrame(frame);
  });
})();
