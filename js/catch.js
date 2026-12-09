/* ==========================================================================
   DANIE'S ARCADE - Treat Catch Game Logic (js/catch.js)
   Features:
   - 6 hand-drawn pixel-art catcher characters (pick one on the start screen)
   - Falling treats (cake, cupcake, donut, cookie, ice cream, pizza, strawberry)
   - Golden cake bonus, heart pickup (+1 life), bombs & burnt toast (-1 life)
   - Combo multiplier, levels that speed up the fall rate
   - Touch drag / mouse / keyboard controls, pause, per-player saves
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. EDITABLE SETTINGS
     ------------------------------------------------------------------------ */
  const W = 120;               // Internal canvas width  (scaled up with CSS)
  const H = 180;               // Internal canvas height
  const GROUND_Y = 168;        // Where the floor starts
  const FOOD = 12;             // Size of each falling item (12x12 pixels)
  const CATCHER = 16;          // Size of each catcher sprite (16x16 pixels)
  const START_LIVES = 3;
  const MAX_LIVES = 5;
  const CATCHES_PER_LEVEL = 10;

  /* ------------------------------------------------------------------------
     2. PIXEL PALETTE (one letter = one color in every sprite grid below)
     ------------------------------------------------------------------------ */
  const PAL = {
    K: "#1f1740", // ink outline
    W: "#f6efdc", // cream
    H: "#ffffff", // white
    G: "#f2b934", // gold
    g: "#c99218", // dark gold
    Y: "#ffe27a", // light yellow
    R: "#b0393f", // crimson
    r: "#85252a", // dark crimson
    L: "#9588d2", // lilac
    D: "#594fa3", // dark lilac
    P: "#f4a6c0", // pink
    p: "#e0709a", // hot pink
    B: "#b07a4b", // brown
    b: "#7a4f30", // dark brown
    O: "#e8833a", // orange
    N: "#5fae5a", // green
    n: "#3b7d3e", // dark green
    T: "#6ec6e8", // sky blue
    E: "#b8b4d6", // light gray
    e: "#6e6a94", // gray
    k: "#2a1f1a"  // burnt black
  };

  /* ------------------------------------------------------------------------
     3. FALLING ITEM SPRITES (12x12 each)
     ------------------------------------------------------------------------ */
  const FOOD_GRIDS = {
    cake: [
      ".....RR.....",
      "....RRRR....",
      "...KKKKKK...",
      ".KKWWWWWWKK.",
      ".KWWWWWWWWK.",
      ".KPPPPPPPPK.",
      ".KPPPPPPPPK.",
      ".KWWWWWWWWK.",
      ".KWWWWWWWWK.",
      ".KPPPPPPPPK.",
      ".KKKKKKKKKK.",
      "............"
    ],
    cupcake: [
      ".....KK.....",
      "....RRRR....",
      "...PPPPPP...",
      "..PWPWPWPP..",
      ".PPPPPPPPPP.",
      ".KKKKKKKKKK.",
      "..BbBbBbBb..",
      "..BbBbBbBb..",
      "...bBbBbB...",
      "...BbBbBb...",
      "....KKKK....",
      "............"
    ],
    donut: [
      "....KKKK....",
      "..KKPPPPKK..",
      ".KPPWPPPPPK.",
      "KPPPKKKKPPPK",
      "KPWPKKKKPPPK",
      "KPPPKKKKPWPK",
      "KPPPKKKKPPPK",
      ".KPPPPWPPPK.",
      ".KPPPPPPPPK.",
      "..KKBBBBKK..",
      "....KKKK....",
      "............"
    ],
    cookie: [
      "....KKKK....",
      "..KKGGGGKK..",
      ".KGGGbGGGGK.",
      ".KGbGGGGbGK.",
      "KGGGGGgGGGGK",
      "KGgGGGGGbGGK",
      "KGGGbGGGGGGK",
      "KGGGGGGbGgGK",
      ".KGgGGGGGGK.",
      ".KGGGbGGGGK.",
      "..KKGGGGKK..",
      "....KKKK...."
    ],
    icecream: [
      "....KKKK....",
      "..KKPPPPKK..",
      ".KPWWPPPPPK.",
      ".KPPPPPPPPK.",
      ".KpPpPpPpPK.",
      "..KKKKKKKK..",
      "...KGgGgK...",
      "....KGgGK...",
      "....KgGgK...",
      ".....KGK....",
      ".....KgK....",
      "......K....."
    ],
    pizza: [
      ".KKKKKKKKKK.",
      ".KBBBBBBBBK.",
      ".KGGRGGGGGK.",
      "..KGGGGGRGK.",
      "..KGRGGGGK..",
      "...KGGGGGK..",
      "...KGGRGK...",
      "....KGGGK...",
      "....KGRK....",
      ".....KGK....",
      ".....KK.....",
      "............"
    ],
    strawberry: [
      "....nnnn....",
      "...nNnNnn...",
      "..KRRRRRRK..",
      ".KRRWRRRRRK.",
      ".KRRRRRWRRK.",
      ".KRWRRRRRRK.",
      "..KRRRRWRK..",
      "..KRRWRRRK..",
      "...KRRRRK...",
      "....KRRK....",
      ".....KK.....",
      "............"
    ],
    heart: [
      "............",
      "..KKK..KKK..",
      ".KRRRKKRRRK.",
      "KRRHRRRRRRRK",
      "KRRRRRRRRRRK",
      "KRRRRRRRRRRK",
      ".KRRRRRRRRK.",
      "..KRRRRRRK..",
      "...KRRRRK...",
      "....KRRK....",
      ".....KK.....",
      "............"
    ],
    bomb: [
      ".......Y....",
      "......YGY...",
      ".......b....",
      "...KKKKKK...",
      "..KeeeeeeK..",
      ".KeEEeeeeeK.",
      ".KeEeeeeeeK.",
      ".KeeeeeeeeK.",
      ".KeeeeeeeeK.",
      "..KeeeeeeK..",
      "...KKKKKK...",
      "............"
    ],
    toast: [
      "...E....E...",
      "....E..E....",
      "..KKK..KKK..",
      ".KBBBKKBBBK.",
      ".KBBBBBBBBK.",
      ".KBkkkkkkBK.",
      ".KBkkkkkkBK.",
      ".KBkkkkkkBK.",
      ".KBBBBBBBBK.",
      ".KKKKKKKKKK.",
      "............",
      "............"
    ]
  };

  // The golden cake is the normal cake recolored in gold
  FOOD_GRIDS.golden = FOOD_GRIDS.cake.map((row) =>
    row.replace(/W/g, "Y").replace(/P/g, "G").replace(/R/g, "g")
  );

  // Item rules: points, whether it hurts, and the burst colors when caught
  const ITEMS = {
    cake:       { pts: 20, bad: false, burst: ["#f4a6c0", "#f6efdc"] },
    cupcake:    { pts: 10, bad: false, burst: ["#f4a6c0", "#b07a4b"] },
    donut:      { pts: 10, bad: false, burst: ["#f4a6c0", "#ffffff"] },
    cookie:     { pts: 5,  bad: false, burst: ["#f2b934", "#7a4f30"] },
    icecream:   { pts: 10, bad: false, burst: ["#f4a6c0", "#f2b934"] },
    pizza:      { pts: 10, bad: false, burst: ["#f2b934", "#b0393f"] },
    strawberry: { pts: 5,  bad: false, burst: ["#b0393f", "#5fae5a"] },
    golden:     { pts: 50, bad: false, burst: ["#ffe27a", "#f2b934", "#ffffff"] },
    heart:      { pts: 25, bad: false, burst: ["#b0393f", "#f4a6c0"] },
    bomb:       { pts: 0,  bad: true,  burst: ["#ff8a3c", "#ffe27a", "#6e6a94"] },
    toast:      { pts: 0,  bad: true,  burst: ["#7a4f30", "#b8b4d6", "#2a1f1a"] }
  };
  const REGULAR_FOODS = ["cake", "cupcake", "donut", "cookie", "icecream", "pizza", "strawberry"];

  /* ------------------------------------------------------------------------
     4. CATCHER CHARACTERS (16x16 each)
     Every catcher balances a tray on their head. The tray (top 3 rows) is the
     part that catches food. To add a new catcher: add an entry here with a
     name, a tray fill (12 letters) and 13 rows of 16-letter body art.
     ------------------------------------------------------------------------ */
  const CATCHERS = [
    {
      id: "mimi",
      name: "Mimi",
      tray: "HWWWWWWWWWWW", // cream plate
      body: [
        "...KOK....KOK...",
        "...KOOKKKKOOK...",
        "...KOOOOOOOOK...",
        "..KOOOOOOOOOOK..",
        "..KOOKOOOOKOOK..",
        "..KOOOOPPOOOOK..",
        "..KOOOKKKKOOOK..",
        "...KOOOOOOOOK...",
        "....KKOOOOKK....",
        "...KWWWWWWWWK...",
        "...KWWWRRWWWK...",
        "...KWWWWWWWWK...",
        "....KKKKKKKK...."
      ]
    },
    {
      id: "bun",
      name: "Bun",
      tray: "BbBbBbBbBbBb", // woven basket
      body: [
        "...KKKKKKKKKK...",
        ".KKKWWWWWWWWKKK.",
        "KPPKWWWWWWWWKPPK",
        "KPPKWKWWWWKWKPPK",
        ".KPKWWWWWWWWKPK.",
        "..KKWWWPPWWWKK..",
        "...KWWWKKWWWK...",
        "...KWWWWWWWWK...",
        "....KKWWWWKK....",
        "...KWWWWWWWWK...",
        "...KWWPPPPWWK...",
        "...KWWPPPPWWK...",
        "....KKKKKKKK...."
      ]
    },
    {
      id: "bruno",
      name: "Bruno",
      tray: "PRRRRRRRRRRR", // red bowl
      body: [
        "..KBBK....KBBK..",
        "..KBBBKKKKBBBK..",
        "...KBBBBBBBBK...",
        "..KBBBBBBBBBBK..",
        "..KBBKBBBBKBBK..",
        "..KBBBSSSSBBBK..",
        "..KBBBSKKSBBBK..",
        "...KBBBSSBBBK...",
        "....KKBBBBKK....",
        "...KBBBBBBBBK...",
        "...KBBYYYYBBK...",
        "...KBBYYYYBBK...",
        "....KKKKKKKK...."
      ]
    },
    {
      id: "hop",
      name: "Hop",
      tray: "NNNNNNNNnNNN", // lily pad
      body: [
        "..KWWK....KWWK..",
        "..KWKKNNNNKKWK..",
        "..KNNNNNNNNNNK..",
        ".KNNNNNNNNNNNNK.",
        ".KNNNNNNNNNNNNK.",
        ".KNNKKKKKKKKNNK.",
        ".KNNNPPNNPPNNNK.",
        "..KNNNNNNNNNNK..",
        "...KKNNNNNNKK...",
        "...KNNWWWWNNK...",
        "...KNNWWWWNNK...",
        "...KNNNNNNNNK...",
        "....KKKKKKKK...."
      ]
    },
    {
      id: "boo",
      name: "Boo",
      tray: "LLLLLLLLLLLL", // lilac tray
      body: [
        "...KKKKKKKKKK...",
        "..KWWWWWWWWWWK..",
        ".KWWWWWWWWWWWWK.",
        ".KWWKKWWWWKKWWK.",
        ".KWWKKWWWWKKWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWPPWWKKWWPPWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KWWWWWWWWWWWWK.",
        ".KKWKKWKKWKKWKK."
      ]
    },
    {
      id: "pip",
      name: "Pip",
      tray: "YGGGGGGGGGGG", // golden tray
      body: [
        ".......KK.......",
        "....KKYYYYKK....",
        "...KYYYYYYYYK...",
        "..KYYYYYYYYYYK..",
        "..KYYKYYYYKYYK..",
        "..KYYYYOOYYYYK..",
        "..KYPYYOOYYPYK..",
        "...KYYYYYYYYK...",
        "....KKYYYYKK....",
        "...KYYYYYYYYK...",
        "...KYYWWWWYYK...",
        "...KYYYYYYYYK...",
        "....KKKKKKKK...."
      ]
    }
  ];

  function catcherRows(c) {
    return [
      "..KKKKKKKKKKKK..",
      ".K" + c.tray + "K.",
      "..KKKKKKKKKKKK..",
      ...c.body
    ];
  }

  /* ------------------------------------------------------------------------
     5. SPRITE BUILDING HELPERS
     ------------------------------------------------------------------------ */
  function buildSprite(rows, w, h, name) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (rows.length !== h) console.warn(`[Treat Catch] ${name} has ${rows.length} rows, expected ${h}`);
    rows.forEach((row, y) => {
      if (row.length !== w) console.warn(`[Treat Catch] ${name} row ${y} is ${row.length} wide, expected ${w}`);
      for (let x = 0; x < w; x++) {
        const color = PAL[row[x]];
        if (color) {
          ctx.fillStyle = color;
          ctx.fillRect(x, y, 1, 1);
        }
      }
    });
    return c;
  }

  // Makes a crimson outline version of a sprite (used to flag dangerous items)
  function buildHalo(sprite) {
    const c = document.createElement("canvas");
    c.width = sprite.width;
    c.height = sprite.height;
    const ctx = c.getContext("2d");
    ctx.drawImage(sprite, 0, 0);
    ctx.globalCompositeOperation = "source-in";
    ctx.fillStyle = "#ff4d5a";
    ctx.fillRect(0, 0, c.width, c.height);
    return c;
  }

  const foodSprites = {};
  const haloSprites = {};
  Object.entries(FOOD_GRIDS).forEach(([key, rows]) => {
    foodSprites[key] = buildSprite(rows, FOOD, FOOD, key);
    if (ITEMS[key].bad) haloSprites[key] = buildHalo(foodSprites[key]);
  });

  const catcherSprites = {};
  CATCHERS.forEach((c) => {
    catcherSprites[c.id] = buildSprite(catcherRows(c), CATCHER, CATCHER, c.name);
  });

  /* ------------------------------------------------------------------------
     6. DOM REFERENCES & SAVED DATA
     ------------------------------------------------------------------------ */
  const canvas = document.getElementById("ct-canvas");
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = false;

  const el = {
    score: document.getElementById("ct-score"),
    best: document.getElementById("ct-best"),
    combo: document.getElementById("ct-combo"),
    level: document.getElementById("ct-level"),
    pauseBtn: document.getElementById("ct-pause-btn"),
    menu: document.getElementById("ct-menu"),
    pause: document.getElementById("ct-pause"),
    over: document.getElementById("ct-over"),
    charGrid: document.getElementById("ct-char-grid"),
    menuBest: document.getElementById("ct-menu-best"),
    startBtn: document.getElementById("ct-start-btn"),
    resumeBtn: document.getElementById("ct-resume-btn"),
    restartBtn: document.getElementById("ct-restart-btn"),
    againBtn: document.getElementById("ct-again-btn"),
    changeBtn: document.getElementById("ct-change-btn"),
    overBadge: document.getElementById("ct-over-badge"),
    overScore: document.getElementById("ct-over-score"),
    overBest: document.getElementById("ct-over-best"),
    overCaught: document.getElementById("ct-over-caught"),
    overCombo: document.getElementById("ct-over-combo"),
    overLevel: document.getElementById("ct-over-level")
  };

  let bestScore = 0;
  let totalCaught = 0;
  let charId = CATCHERS[0].id;

  function loadSaves() {
    bestScore = Number(Arcade.loadData("ct_best_score", 0)) || 0;
    totalCaught = Number(Arcade.loadData("ct_total_caught", 0)) || 0;
    const saved = Arcade.loadData("ct_char", CATCHERS[0].id);
    charId = CATCHERS.some((c) => c.id === saved) ? saved : CATCHERS[0].id;
  }

  /* ------------------------------------------------------------------------
     7. GAME STATE
     ------------------------------------------------------------------------ */
  const PLAYER_Y = GROUND_Y - CATCHER;
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  const state = {
    mode: "menu", // "menu" | "playing" | "paused" | "over"
    score: 0,
    combo: 0,
    maxCombo: 0,
    caught: 0,
    level: 1,
    lives: START_LIVES,
    items: [],
    particles: [],
    popups: [],
    px: (W - CATCHER) / 2,
    targetX: (W - CATCHER) / 2,
    squish: 0,
    invuln: 0,
    shake: 0,
    flash: 0,
    spawnTimer: 0.6,
    spawnedCount: 0,
    banner: { text: "", t: 0 },
    time: 0
  };

  function resetGame() {
    state.score = 0;
    state.combo = 0;
    state.maxCombo = 0;
    state.caught = 0;
    state.level = 1;
    state.lives = START_LIVES;
    state.items = [];
    state.particles = [];
    state.popups = [];
    state.px = (W - CATCHER) / 2;
    state.targetX = state.px;
    state.squish = 0;
    state.invuln = 0;
    state.shake = 0;
    state.flash = 0;
    state.spawnTimer = 0.6;
    state.spawnedCount = 0;
    state.banner = { text: "", t: 0 };
    updateHUD();
  }

  function comboMultiplier() {
    return Math.min(5, 1 + Math.floor(state.combo / 5));
  }

  function updateHUD() {
    el.score.textContent = state.score.toLocaleString();
    el.best.textContent = Math.max(bestScore, state.score).toLocaleString();
    el.combo.textContent = `${state.combo} · x${comboMultiplier()}`;
    el.level.textContent = String(state.level);
  }

  /* ------------------------------------------------------------------------
     8. SPAWNING
     ------------------------------------------------------------------------ */
  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function spawnItem() {
    const lvl = state.level;
    const roll = Math.random();
    const hazardChance = Math.min(0.08 + lvl * 0.022, 0.32);
    const heartChance = state.lives < MAX_LIVES ? 0.03 : 0;
    const goldenChance = 0.04;
    let type;

    if (state.spawnedCount < 2) {
      // The very first items are always safe treats
      type = REGULAR_FOODS[Math.floor(Math.random() * REGULAR_FOODS.length)];
    } else if (roll < hazardChance) {
      type = Math.random() < 0.62 ? "bomb" : "toast";
    } else if (roll < hazardChance + heartChance) {
      type = "heart";
    } else if (roll < hazardChance + heartChance + goldenChance) {
      type = "golden";
    } else {
      type = REGULAR_FOODS[Math.floor(Math.random() * REGULAR_FOODS.length)];
    }

    const x = rand(4, W - FOOD - 4);
    state.items.push({
      type,
      x,
      baseX: x,
      y: -FOOD,
      vy: Math.min(30 + lvl * 5 + Math.random() * 18, 108),
      phase: Math.random() * Math.PI * 2,
      sway: ITEMS[type].bad ? 0 : rand(0, 2.2)
    });
    state.spawnedCount++;
  }

  function nextSpawnDelay() {
    const base = Math.max(0.4, 1.05 - state.level * 0.055);
    return base * (0.75 + Math.random() * 0.5);
  }

  /* ------------------------------------------------------------------------
     9. EFFECTS: PARTICLES & FLOATING TEXT
     ------------------------------------------------------------------------ */
  function burst(x, y, colors, count = 9, power = 38) {
    if (motionQuery.matches) count = Math.ceil(count / 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = rand(power * 0.4, power);
      state.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 18,
        life: rand(0.35, 0.7),
        age: 0,
        size: Math.random() < 0.4 ? 2 : 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function crumbs(x, y, colors) {
    for (let i = 0; i < 5; i++) {
      state.particles.push({
        x: x + rand(-3, 3),
        y,
        vx: rand(-22, 22),
        vy: rand(-34, -10),
        life: rand(0.3, 0.55),
        age: 0,
        size: 1,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function addPopup(x, y, text, color = "#ffe27a") {
    state.popups.push({ x, y, text, color, age: 0, life: 0.9 });
  }

  /* ------------------------------------------------------------------------
     10. CORE UPDATE LOOP
     ------------------------------------------------------------------------ */
  const keys = { left: false, right: false };

  function catchItem(item) {
    const def = ITEMS[item.type];
    const cx = item.x + FOOD / 2;
    const cy = PLAYER_Y;

    if (def.bad) {
      if (state.invuln > 0) {
        burst(cx, cy, def.burst, 5, 24);
        return;
      }
      state.lives--;
      state.combo = 0;
      state.invuln = 1.1;
      state.shake = 0.3;
      state.flash = 0.25;
      burst(cx, cy, def.burst, 14, 52);
      addPopup(cx, cy - 8, item.type === "bomb" ? "BOOM!" : "YUCK!", "#ff6b76");
      Arcade.Sound.hurt();
      updateHUD();
      if (state.lives <= 0) endGame();
      return;
    }

    state.squish = 0.12;
    burst(cx, cy, def.burst);

    if (item.type === "heart") {
      state.lives = Math.min(MAX_LIVES, state.lives + 1);
      state.score += def.pts;
      addPopup(cx, cy - 8, "+1 LIFE", "#ff8f9d");
      Arcade.Sound.heart();
      updateHUD();
      return;
    }

    state.combo++;
    state.maxCombo = Math.max(state.maxCombo, state.combo);
    const mult = comboMultiplier();
    const gained = def.pts * mult;
    state.score += gained;
    state.caught++;
    totalCaught++;
    addPopup(cx, cy - 8, `+${gained}`, item.type === "golden" ? "#ffe27a" : "#f6efdc");

    if (item.type === "golden") {
      Arcade.Sound.golden();
    } else {
      Arcade.Sound.pop();
    }

    if (state.combo > 0 && state.combo % 5 === 0) {
      addPopup(W / 2, 74, `COMBO ${state.combo}!`, "#9588d2");
    }

    const newLevel = 1 + Math.floor(state.caught / CATCHES_PER_LEVEL);
    if (newLevel > state.level) {
      state.level = newLevel;
      state.banner = { text: `LEVEL ${newLevel}`, t: 1.7 };
      Arcade.Sound.levelUp();
    }
    updateHUD();
  }

  function update(dt) {
    state.time += dt;

    // Keyboard movement
    if (keys.left) state.targetX -= 135 * dt;
    if (keys.right) state.targetX += 135 * dt;
    state.targetX = Math.max(0, Math.min(W - CATCHER, state.targetX));

    // Smooth follow
    state.px += (state.targetX - state.px) * Math.min(1, dt * 20);

    if (state.squish > 0) state.squish -= dt;
    if (state.invuln > 0) state.invuln -= dt;
    if (state.shake > 0) state.shake -= dt;
    if (state.flash > 0) state.flash -= dt;
    if (state.banner.t > 0) state.banner.t -= dt;

    // Spawn
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      spawnItem();
      state.spawnTimer = nextSpawnDelay();
    }

    // Move items & check for catches
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      const prevBottom = it.y + FOOD;
      it.y += it.vy * dt;
      it.x = it.baseX + Math.sin(state.time * 2.4 + it.phase) * it.sway;
      const bottom = it.y + FOOD;
      const cx = it.x + FOOD / 2;

      const overTray = cx >= state.px - 1 && cx <= state.px + CATCHER + 1;
      if (overTray && prevBottom <= PLAYER_Y + 3 && bottom >= PLAYER_Y + 1) {
        state.items.splice(i, 1);
        catchItem(it);
        if (state.mode !== "playing") return;
        continue;
      }

      if (bottom >= GROUND_Y) {
        const def = ITEMS[it.type];
        crumbs(cx, GROUND_Y - 1, def.burst);
        if (!def.bad && it.type !== "heart" && state.combo > 0) {
          state.combo = 0;
          updateHUD();
        }
        state.items.splice(i, 1);
      }
    }

    // Particles
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        state.particles.splice(i, 1);
        continue;
      }
      p.vy += 150 * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }

    // Popups
    for (let i = state.popups.length - 1; i >= 0; i--) {
      const p = state.popups[i];
      p.age += dt;
      p.y -= 18 * dt;
      if (p.age >= p.life) state.popups.splice(i, 1);
    }
  }

  /* ------------------------------------------------------------------------
     11. BACKGROUND (pre-drawn once) & PER-FRAME RENDERING
     ------------------------------------------------------------------------ */
  const bg = document.createElement("canvas");
  bg.width = W;
  bg.height = H;
  const stars = [];

  function buildBackground() {
    const b = bg.getContext("2d");

    // Sky bands
    const bands = ["#140e2b", "#180f32", "#1c1239", "#211642", "#251b4d", "#2b1f56", "#312460", "#372a69", "#3c2c73", "#432f79", "#49347f", "#503a86"];
    const bandH = Math.ceil(GROUND_Y / bands.length);
    bands.forEach((color, i) => {
      b.fillStyle = color;
      b.fillRect(0, i * bandH, W, bandH);
    });

    // Moon
    const mx = 98, my = 24, mr = 8;
    for (let y = -mr; y <= mr; y++) {
      for (let x = -mr; x <= mr; x++) {
        const inMoon = Math.hypot(x, y) <= mr;
        const inCut = Math.hypot(x - 4, y + 2) <= mr - 1;
        if (inMoon && !inCut) {
          b.fillStyle = "#f6efdc";
          b.fillRect(mx + x, my + y, 1, 1);
        }
      }
    }

    // Distant buildings (two layers)
    function skyline(color, minH, maxH, windowChance, seed) {
      let x = -2;
      let s = seed;
      const nextRand = () => {
        s = (s * 9301 + 49297) % 233280;
        return s / 233280;
      };
      while (x < W) {
        const bw = 9 + Math.floor(nextRand() * 9);
        const bh = minH + Math.floor(nextRand() * (maxH - minH));
        b.fillStyle = color;
        b.fillRect(x, GROUND_Y - bh, bw, bh);
        for (let wy = GROUND_Y - bh + 3; wy < GROUND_Y - 4; wy += 5) {
          for (let wx = x + 2; wx < x + bw - 2; wx += 4) {
            if (nextRand() < windowChance) {
              b.fillStyle = nextRand() < 0.5 ? "#f2b934" : "#f6efdc";
              b.fillRect(wx, wy, 2, 2);
            }
          }
        }
        x += bw + 1;
      }
    }
    skyline("#3a2c74", 22, 54, 0.1, 7);
    skyline("#2a1f5c", 12, 36, 0.16, 31);

    // Ground with bricks
    b.fillStyle = "#594fa3";
    b.fillRect(0, GROUND_Y, W, H - GROUND_Y);
    b.fillStyle = "#9588d2";
    b.fillRect(0, GROUND_Y, W, 1);
    b.fillStyle = "#3d316b";
    b.fillRect(0, GROUND_Y + 6, W, 1);
    for (let x = 0; x < W; x += 12) {
      b.fillRect(x, GROUND_Y + 1, 1, 5);
      b.fillRect(x + 6, GROUND_Y + 7, 1, 5);
    }

    // Twinkling star data
    stars.length = 0;
    for (let i = 0; i < 26; i++) {
      stars.push({
        x: Math.floor(Math.random() * W),
        y: Math.floor(Math.random() * 90),
        phase: Math.random() * Math.PI * 2,
        speed: 1 + Math.random() * 2
      });
    }
  }

  function drawText(text, x, y, color, size = 8) {
    ctx.font = `bold ${size}px "Pixelify Sans", monospace`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#1f1740";
    ctx.strokeText(text, Math.round(x), Math.round(y));
    ctx.fillStyle = color;
    ctx.fillText(text, Math.round(x), Math.round(y));
  }

  const HEART_MINI = [
    ".RR.RR.",
    "RRRRRRR",
    "RRRRRRR",
    ".RRRRR.",
    "..RRR..",
    "...R..."
  ];

  function drawMiniHeart(x, y, color) {
    ctx.fillStyle = color;
    HEART_MINI.forEach((row, ry) => {
      for (let rx = 0; rx < row.length; rx++) {
        if (row[rx] === "R") ctx.fillRect(x + rx, y + ry, 1, 1);
      }
    });
  }

  function render() {
    ctx.save();
    ctx.clearRect(0, 0, W, H);

    // Screen shake
    if (state.shake > 0 && !motionQuery.matches) {
      ctx.translate(Math.round(rand(-1.5, 1.5)), Math.round(rand(-1.5, 1.5)));
    }

    ctx.drawImage(bg, 0, 0);

    // Stars
    const t = performance.now() / 1000;
    stars.forEach((s) => {
      const bright = motionQuery.matches ? 0.8 : (Math.sin(t * s.speed + s.phase) + 1) / 2;
      if (bright < 0.25) return;
      ctx.fillStyle = bright > 0.8 ? "#ffffff" : "#ffe8ff";
      ctx.fillRect(s.x, s.y, 1, 1);
      if (bright > 0.92) {
        ctx.fillRect(s.x - 1, s.y, 3, 1);
        ctx.fillRect(s.x, s.y - 1, 1, 3);
      }
    });

    // Falling items
    state.items.forEach((it) => {
      const x = Math.round(it.x);
      const y = Math.round(it.y);
      const halo = haloSprites[it.type];
      if (halo) {
        const pulse = Math.sin(t * 10) > 0 ? 1 : 0.55;
        ctx.globalAlpha = pulse;
        ctx.drawImage(halo, x - 1, y);
        ctx.drawImage(halo, x + 1, y);
        ctx.drawImage(halo, x, y - 1);
        ctx.drawImage(halo, x, y + 1);
        ctx.globalAlpha = 1;
      }
      ctx.drawImage(foodSprites[it.type], x, y);

      if (it.type === "golden") {
        const sparkle = Math.sin(t * 8 + it.phase) > 0.3;
        if (sparkle) {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(x + 1, y + 2, 1, 1);
          ctx.fillRect(x + 10, y + 5, 1, 1);
          ctx.fillRect(x + 8, y - 1, 1, 1);
        }
      }
    });

    // Catcher (skip every other flicker frame while invulnerable)
    const sprite = catcherSprites[charId];
    const flicker = state.invuln > 0 && Math.floor(state.invuln * 14) % 2 === 0;
    if (!flicker) {
      const bob = state.mode === "menu" ? Math.round(Math.sin(t * 3)) : 0;
      const dy = (state.squish > 0 ? 1 : 0) + bob;
      ctx.drawImage(sprite, Math.round(state.px), PLAYER_Y + dy);
    }

    // Particles
    state.particles.forEach((p) => {
      ctx.globalAlpha = Math.max(0, 1 - p.age / p.life);
      ctx.fillStyle = p.color;
      ctx.fillRect(Math.round(p.x), Math.round(p.y), p.size, p.size);
    });
    ctx.globalAlpha = 1;

    // Popups
    state.popups.forEach((p) => {
      ctx.globalAlpha = Math.max(0, 1 - Math.pow(p.age / p.life, 2));
      drawText(p.text, p.x, p.y, p.color, 8);
    });
    ctx.globalAlpha = 1;

    // Hearts (top-left)
    for (let i = 0; i < MAX_LIVES; i++) {
      const hx = 4 + i * 9;
      if (i < state.lives) {
        drawMiniHeart(hx + 1, 5, "#1f1740");
        drawMiniHeart(hx, 4, "#ff5c6c");
      } else if (state.mode !== "menu") {
        drawMiniHeart(hx, 4, "#3d316b");
      }
    }

    // Level banner
    if (state.banner.t > 0) {
      const fade = Math.min(1, state.banner.t / 0.5);
      ctx.globalAlpha = fade;
      drawText(state.banner.text, W / 2, 50, "#f2b934", 14);
      ctx.globalAlpha = 1;
    }

    ctx.restore();

    // Damage flash
    if (state.flash > 0) {
      ctx.fillStyle = `rgba(255, 60, 80, ${Math.min(0.35, state.flash * 1.4)})`;
      ctx.fillRect(0, 0, W, H);
    }
  }

  /* ------------------------------------------------------------------------
     12. GAME FLOW (menu -> playing -> paused -> over)
     ------------------------------------------------------------------------ */
  function show(overlay, visible) {
    overlay.hidden = !visible;
  }

  function showMenu() {
    state.mode = "menu";
    resetGame();
    el.menuBest.textContent = bestScore.toLocaleString();
    show(el.menu, true);
    show(el.pause, false);
    show(el.over, false);
    el.pauseBtn.hidden = true;
  }

  function startGame() {
    Arcade.Sound.click();
    resetGame();
    state.mode = "playing";
    show(el.menu, false);
    show(el.pause, false);
    show(el.over, false);
    el.pauseBtn.hidden = false;
  }

  function pauseGame() {
    if (state.mode !== "playing") return;
    state.mode = "paused";
    keys.left = keys.right = false;
    show(el.pause, true);
  }

  function resumeGame() {
    if (state.mode !== "paused") return;
    Arcade.Sound.click();
    state.mode = "playing";
    show(el.pause, false);
  }

  function endGame() {
    state.mode = "over";
    keys.left = keys.right = false;
    el.pauseBtn.hidden = true;

    const newBest = state.score > bestScore;
    if (newBest) {
      bestScore = state.score;
      Arcade.saveData("ct_best_score", bestScore);
    }
    Arcade.saveData("ct_total_caught", totalCaught);

    el.overBadge.textContent = newBest && state.score > 0 ? "★ New Best! ★" : "Out of Hearts";
    el.overScore.textContent = state.score.toLocaleString();
    el.overBest.textContent = bestScore.toLocaleString();
    el.overCaught.textContent = String(state.caught);
    el.overCombo.textContent = String(state.maxCombo);
    el.overLevel.textContent = String(state.level);
    updateHUD();

    // Small delay so the final hit is visible before the modal covers it
    setTimeout(() => {
      if (state.mode !== "over") return;
      show(el.over, true);
      if (newBest && state.score > 0) {
        Arcade.Sound.win();
        Arcade.launchConfetti();
      } else {
        Arcade.Sound.over();
      }
    }, 650);
  }

  /* ------------------------------------------------------------------------
     13. CHARACTER PICKER
     ------------------------------------------------------------------------ */
  function buildCharPicker() {
    el.charGrid.innerHTML = "";
    CATCHERS.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ct-char";
      btn.dataset.id = c.id;
      btn.setAttribute("aria-label", `Choose ${c.name}`);

      const preview = document.createElement("canvas");
      preview.width = CATCHER;
      preview.height = CATCHER;
      preview.getContext("2d").drawImage(catcherSprites[c.id], 0, 0);
      btn.appendChild(preview);

      const name = document.createElement("span");
      name.textContent = c.name;
      btn.appendChild(name);

      btn.addEventListener("click", () => {
        charId = c.id;
        Arcade.saveData("ct_char", charId);
        Arcade.Sound.snap();
        syncCharPicker();
      });
      el.charGrid.appendChild(btn);
    });
    syncCharPicker();
  }

  function syncCharPicker() {
    el.charGrid.querySelectorAll(".ct-char").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.id === charId));
    });
  }

  /* ------------------------------------------------------------------------
     14. INPUT: touch drag, mouse, keyboard
     ------------------------------------------------------------------------ */
  const stage = document.getElementById("ct-stage");
  let drag = null;

  function pointerToLogicalX(clientX) {
    const rect = canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * W;
  }

  function clampTarget(x) {
    return Math.max(0, Math.min(W - CATCHER, x));
  }

  stage.addEventListener("pointerdown", (e) => {
    if (state.mode !== "playing" || e.target.closest("button")) return;
    if (e.pointerType === "mouse") {
      state.targetX = clampTarget(pointerToLogicalX(e.clientX) - CATCHER / 2);
    } else {
      // Finger drags are relative so your hand never covers the catcher
      drag = { startX: e.clientX, startTarget: state.targetX };
    }
    try { stage.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
  });

  stage.addEventListener("pointermove", (e) => {
    if (state.mode !== "playing") return;
    if (e.pointerType === "mouse") {
      state.targetX = clampTarget(pointerToLogicalX(e.clientX) - CATCHER / 2);
    } else if (drag) {
      const rect = canvas.getBoundingClientRect();
      const dx = ((e.clientX - drag.startX) / rect.width) * W * 1.15;
      state.targetX = clampTarget(drag.startTarget + dx);
    }
  });

  function endDrag() {
    drag = null;
  }
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  window.addEventListener("keydown", (e) => {
    const key = e.key;
    if (key === "ArrowLeft" || key === "a" || key === "A") {
      if (state.mode === "playing") { keys.left = true; e.preventDefault(); }
    } else if (key === "ArrowRight" || key === "d" || key === "D") {
      if (state.mode === "playing") { keys.right = true; e.preventDefault(); }
    } else if (key === "p" || key === "P" || key === "Escape") {
      if (state.mode === "playing") pauseGame();
      else if (state.mode === "paused") resumeGame();
    }
  });

  window.addEventListener("keyup", (e) => {
    const key = e.key;
    if (key === "ArrowLeft" || key === "a" || key === "A") keys.left = false;
    if (key === "ArrowRight" || key === "d" || key === "D") keys.right = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      pauseGame();
      Arcade.saveData("ct_total_caught", totalCaught);
    }
  });
  window.addEventListener("pagehide", () => {
    Arcade.saveData("ct_total_caught", totalCaught);
  });

  /* ------------------------------------------------------------------------
     15. MAIN LOOP & INITIALIZATION
     ------------------------------------------------------------------------ */
  let lastFrame = performance.now();

  function frame(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;
    if (state.mode === "playing") {
      update(dt);
    } else if (state.mode === "over") {
      // Let the last particles settle behind the Game Over card
      state.particles.forEach((p) => {
        p.age += dt;
        p.vy += 150 * dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      });
      state.particles = state.particles.filter((p) => p.age < p.life);
      if (state.flash > 0) state.flash -= dt;
      if (state.shake > 0) state.shake -= dt;
      if (state.invuln > 0) state.invuln -= dt;
    }
    render();
    requestAnimationFrame(frame);
  }

  document.addEventListener("DOMContentLoaded", () => {
    Arcade.initTopBar({ title: "Treat Catch", showHome: true });
    canvas.width = W;
    canvas.height = H;
    ctx.imageSmoothingEnabled = false;

    loadSaves();
    buildBackground();
    buildCharPicker();

    el.startBtn.addEventListener("click", startGame);
    el.againBtn.addEventListener("click", startGame);
    el.restartBtn.addEventListener("click", startGame);
    el.resumeBtn.addEventListener("click", resumeGame);
    el.pauseBtn.addEventListener("click", () => {
      Arcade.Sound.click();
      pauseGame();
    });
    el.changeBtn.addEventListener("click", () => {
      Arcade.Sound.click();
      showMenu();
    });

    // Switching between Danie and Nikko loads their own save
    window.addEventListener("arcade:playerchange", () => {
      loadSaves();
      buildCharPicker();
      showMenu();
    });

    if (document.fonts && document.fonts.load) {
      document.fonts.load('bold 8px "Pixelify Sans"').catch(() => {});
    }

    showMenu();
    requestAnimationFrame(frame);
  });
})();
