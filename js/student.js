/* student.js — the student's home: village footpath, word of the day, quest, teacher notes. */

// Short, friendly things the bondhu says when you click it
const BONDHU_LINES = ["চলো পড়ি! 📖", "তুমি পারবে! 💪", "আমি তোমার সাথে আছি!", "আজ কোন গল্পটা পড়বে?", "হি হি, কাতুকুতু লাগে! 😄"];
const randomLine = () => BONDHU_LINES[Math.floor(Math.random() * BONDHU_LINES.length)];

// ---------------- My bondhu card ----------------
function drawBuddy() {
  const s = getState();
  const level = LEVELS[Math.min(4, Math.floor(s.node / 3))];
  document.getElementById("buddyCard").innerHTML = `
    <div class="buddy-pic" id="buddyPic" role="button" tabindex="0" aria-label="বন্ধুকে চাপ দাও">${bondhuSVG(s.bondhu)}</div>
    <p class="buddy-say" id="buddySay"></p>
    <h3>${s.bondhu.name || "বন্ধু"}</h3>
    <span class="lv" style="background:${level.color}">${level.name}</span>
    <p class="small muted">${s.profile.name}-র বন্ধু · 🪙 ${bn(s.coins)}</p>
    <a class="btn btn-sm btn-sun" href="wardrobe.html">👕 সাজিয়ে দাও</a>`;

  const pic = document.getElementById("buddyPic");
  onTap(pic, () => {
    replayClass(pic, "jump");
    document.getElementById("buddySay").textContent = randomLine();
  });
}

// ---------------- Chapter scenes ----------------
// Each chapter banner shows a tiny animated picture of its place (styled in css/village.css).
//   stage = the moving pieces, sound = the word that pops up when the banner is clicked,
//   deco  = things placed beside the footpath in that chapter
const SCENES = {
  pond: {   // পুকুরপাড় — pond bank
    stage: `<span class="water"></span><span class="duck">🦆</span><span class="lotus">🪷</span><span class="fish">🐟</span><span class="frog">🐸</span>`,
    sound: "টুপ! 🐸 ঘ্যাঁঘোঁ!",
    deco: ["🐸", "🌿", "🐌"],
  },
  paddy: {  // ধানক্ষেত — paddy field
    stage: `${'<span class="stalk">🌾</span>'.repeat(7)}<span class="bird">🐦</span><span class="sun">🌤️</span>`,
    sound: "সর সর… 🌬️",
    deco: ["🌾", "🐄", "🌼"],
  },
  ghat: {   // নদীর ঘাট — river ghat
    stage: `<span class="steps"></span><span class="water"></span><span class="boat-sail">⛵</span><span class="fish">🐟</span>`,
    sound: "ছলাৎ ছলাৎ! 🌊",
    deco: ["🪨", "🦆", "🎣"],
  },
  mango: {  // আমবাগান — mango orchard
    stage: `<span class="tree">🌳</span><span class="tree">🌳</span><span class="mango m1">🥭</span><span class="mango m2">🥭</span><span class="parrot">🦜</span>`,
    sound: "টুপটাপ! 🥭",
    deco: ["🌳", "🥭", "🐿️"],
  },
};

// ---------------- The path: a village footpath (মেঠো পথ) with stepping stones ----------------
const TRAIL_W = 360;      // width of the drawing area, in pixels
const STEP_GAP = 124;     // vertical space between stones
const SWING = 70;         // how far the path swings left and right of the centre

function drawPath() {
  const s = getState();
  let step = 0;                       // counts every step on the whole path
  let passageNo = 0;                  // counts the reading steps (each reads its own passage)
  let html = "";

  UNITS.forEach((unit) => {
    const count = unit.nodes.length;
    const height = count * STEP_GAP;
    const scene = SCENES[unit.theme];
    const doneHere = Math.min(Math.max(s.node - step, 0), count);   // finished steps in this chapter

    // centre of each stone: an even rhythm of centre → right → centre → left
    const points = unit.nodes.map((type, k) => ({
      x: TRAIL_W / 2 + Math.round(Math.sin((step + k) * Math.PI / 2)) * SWING,
      y: STEP_GAP / 2 + k * STEP_GAP,
    }));

    // path = top edge → every stone → bottom edge; the walked part stops at the current stone
    const route = [{ x: TRAIL_W / 2, y: 0 }, ...points, { x: TRAIL_W / 2, y: height }];
    const pieces = curvePieces(route);
    const start = `M ${route[0].x} ${route[0].y}`;
    const fullPath = `${start} ${pieces.join(" ")}`;
    const walkedPath = `${start} ${(doneHere >= count ? pieces : pieces.slice(0, doneHere + 1)).join(" ")}`;

    // ---- chapter banner ----
    html += `<div class="scene theme-${unit.theme} reveal" style="--c:${unit.color}" role="button" tabindex="0"
                  aria-label="${unit.title} — ${bn(doneHere)}/${bn(count)} ধাপ শেষ">
               <div class="scene-text">
                 <b>${unit.title}</b><span>${unit.sub}</span>
                 <div class="scene-progress"><i style="width:${(doneHere / count) * 100}%"></i></div>
                 <small>${bn(doneHere)}/${bn(count)} ধাপ শেষ</small>
               </div>
               <div class="scene-stage" aria-hidden="true">${scene.stage}</div>
               <div class="scene-sound" aria-hidden="true">${scene.sound}</div>
             </div>`;

    // ---- the footpath (real pixels, so the stones sit exactly on it) ----
    html += `<div class="trail" style="height:${height}px">
               <svg class="trail-svg" width="${TRAIL_W}" height="${height}" aria-hidden="true">
                 <path class="trail-grass" d="${fullPath}"/>
                 <path class="trail-dirt" d="${fullPath}"/>
                 <path class="trail-middle" d="${fullPath}"/>
                 <path class="trail-ahead" d="${fullPath}"/>
                 ${doneHere > 0 ? `<path class="trail-walked" d="${walkedPath}"/>` : ""}
               </svg>`;

    // ---- plants and animals beside the path (between stones, on the roomier side) ----
    points.slice(0, -1).forEach((p, k) => {
      const midX = (p.x + points[k + 1].x) / 2;
      const x = midX > TRAIL_W / 2 ? midX - 120 : midX + 120;
      html += `<span class="deco" style="left:${x}px; top:${p.y + STEP_GAP / 2}px; animation-delay:-${k}s"
                     aria-hidden="true">${scene.deco[k % scene.deco.length]}</span>`;
    });

    // ---- the stones ----
    unit.nodes.forEach((type, k) => {
      const status = step < s.node ? "done" : step === s.node ? "current" : "locked";
      const icon = type === "chest" ? (status === "done" ? "🪙" : "🏺")
                 : status === "done" ? "⭐" : status === "current" ? "📖" : "🔒";
      const passage = type === "read" ? PASSAGES[passageNo] : null;
      const label = passage ? passage.title : "উপহার 🎁";
      const roomyLeft = points[k].x > TRAIL_W / 2;          // more space on the left of this stone?
      const near = roomyLeft ? "left" : "right";            // side for the bondhu
      const far = roomyLeft ? "right" : "left";             // the other side

      html += `<div class="step-wrap reveal" style="left:${points[k].x}px; top:${points[k].y}px">`;
      if (status === "current") {
        html += `<div class="start-bubble ${far}">${type === "chest" ? "খোলো!" : "পড়ো!"}</div>
                 <button class="walker ${near}" aria-label="আমার বন্ধু">${bondhuSVG(s.bondhu)}<span class="walker-say"></span></button>`;
      }
      html += `<button class="pad ${status} ${type}" style="--k:${k}" data-type="${type}" data-status="${status}"
                       data-passage="${passage ? passageNo : ""}" aria-label="${label}">${icon}</button>
               <span class="pad-label">${label}${status === "done" && passage ? miniStars(passage.result.stars) : ""}</span>
               <div class="step-tip ${status === "current" ? far : near}" aria-hidden="true">${stepTip(type, status, passage)}</div>
               </div>`;
      if (type === "read") passageNo++;
      step++;
    });

    html += `</div>`;
  });

  const col = document.getElementById("pathCol");
  col.innerHTML = html;

  col.querySelectorAll(".pad").forEach((pad) => pad.addEventListener("click", () => onNodeClick(pad)));
  col.querySelectorAll(".scene").forEach((banner) => onTap(banner, () => replayClass(banner, "play", 1300)));
  col.querySelectorAll(".deco").forEach((d) => d.addEventListener("click", () => replayClass(d, "jump", 600)));

  const walker = col.querySelector(".walker");
  if (walker) walker.addEventListener("click", () => {
    replayClass(walker, "jump", 700);
    const say = walker.querySelector(".walker-say");
    say.textContent = randomLine();
    say.classList.add("show");
    clearTimeout(walker.timer);
    walker.timer = setTimeout(() => say.classList.remove("show"), 1800);
  });
}

// Smooth curve pieces that pass exactly through every point (Catmull-Rom turned into Bézier curves).
// Returns one "C ..." piece per gap between points, so a path can stop at any point.
function curvePieces(p) {
  const pieces = [];
  for (let i = 0; i < p.length - 1; i++) {
    const before = p[i - 1] || p[i];
    const after = p[i + 2] || p[i + 1];
    const c1 = { x: p[i].x + (p[i + 1].x - before.x) / 6, y: p[i].y + (p[i + 1].y - before.y) / 6 };
    const c2 = { x: p[i + 1].x - (after.x - p[i].x) / 6, y: p[i + 1].y - (after.y - p[i].y) / 6 };
    pieces.push(`C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${p[i + 1].x} ${p[i + 1].y}`);
  }
  return pieces;
}

// ★★★☆☆ under a finished story's label
function miniStars(stars) {
  return `<span class="mini-stars">${"★".repeat(stars)}<span class="off">${"★".repeat(5 - stars)}</span></span>`;
}

// The little card shown when you hover a step
function stepTip(type, status, passage) {
  if (type === "chest") {
    const line = status === "done" ? "এই উপহার নেওয়া হয়ে গেছে ✓" : status === "current" ? "চাপ দাও, উপহার খোলো!" : "আগের গল্পগুলো পড়লে খুলবে";
    return `<b>🏺 মাটির হাঁড়ি</b>ভেতরে আছে +${bn(30)} 🪙<span class="tip-do">${line}</span>`;
  }
  const level = LEVELS[passage.level - 1];
  const head = `<b>${passage.emoji} ${passage.title}</b>
                <span class="tip-lv" style="background:${level.color}">লেভেল ${bn(level.n)} · ${level.name}</span><br>
                ${bn(passage.words.length)}টি শব্দ`;
  if (status === "done") return `${head} · ${miniStars(passage.result.stars)}<span class="tip-do">🔁 আবার পড়ে অনুশীলন করো</span>`;
  if (status === "current") return `${head}<span class="tip-do">🎤 জোরে পড়ো, ${bn(30)} 🪙 পর্যন্ত জেতো!</span>`;
  return `${head}<span class="tip-do" style="color:var(--muted)">🔒 আগের ধাপ শেষ করো</span>`;
}

function onNodeClick(node) {
  const { status, type, passage } = node.dataset;

  if (status === "locked") {
    replayClass(node, "shake", 400);
    toast("🔒 আগের ধাপগুলো শেষ করলে এটা খুলবে!");
    return;
  }
  if (status === "done") {
    if (type === "chest") toast("🎁 এই উপহার তুমি আগেই নিয়েছ!");
    else location.href = `read.html?p=${passage}&practice=1`;      // read a finished story again
    return;
  }
  // current step
  if (type === "chest") openChest(node);
  else location.href = `read.html?p=${passage}`;                 // read this passage aloud
}

function openChest(node) {
  const s = getState();
  setState({ coins: s.coins + 30, node: s.node + 1 });
  node.textContent = "🎉";
  confetti();
  toast("🎁 উপহার পেয়েছ: +৩০ 🪙");
  setTimeout(() => location.reload(), 1300);
}

// ---------------- Word of the day (random) ----------------
let lastWord = -1;
function showRandomWord() {
  let i;
  do { i = Math.floor(Math.random() * WORDS.length); } while (i === lastWord);
  lastWord = i;
  const w = WORDS[i];
  document.getElementById("wordBig").textContent = w.word;
  // each syllable is its own <span> so it can bounce when the word is clicked
  document.getElementById("wordParts").innerHTML = w.parts.split(" · ")
    .map((part, n) => `<span style="--i:${n}">${part}</span>`).join(" · ");
  document.getElementById("wordMeaning").textContent = "মানে: " + w.meaning;
  document.getElementById("wordExample").textContent = "“" + w.example + "”";
}

// ---------------- Daily quest (collect paddy stalks) ----------------
function drawQuest() {
  const s = getState();
  const goal = 2;
  const done = Math.min(s.todayReads, goal);
  const stalks = Array.from({ length: goal }, (_, i) => `<span class="${i < done ? "got" : ""}">🌾</span>`).join("");
  document.getElementById("questCard").innerHTML = `
    <p class="eyebrow">🎯 আজকের লক্ষ্য</p>
    <p><b>${bn(goal)}টি গল্প পড়ো</b>, ধানের শীষ জমাও আর ${bn(20)} 🪙 বোনাস পাও!</p>
    <div class="stalks">${stalks}</div>
    <p class="small muted">${bn(done)} / ${bn(goal)} শেষ</p>`;
  document.querySelectorAll(".stalks span").forEach((el) => el.addEventListener("click", () =>
    toast(el.classList.contains("got") ? "🌾 এই শীষটা তুমি জমিয়েছ!" : "📖 একটা গল্প পড়লে এই শীষটা সোনালি হবে!")));
}

// ---------------- Messages & gifts from the teacher ----------------
function drawTeacherCard() {
  const s = getState();
  const card = document.getElementById("teacherCard");
  const notes = s.inbox.slice(-2).reverse();
  const gifts = s.gifts.slice(-2).reverse();

  if (!notes.length && !gifts.length) {
    card.innerHTML = `<p class="eyebrow">✉️ শিক্ষিকার চিঠি</p>
      <p class="muted">${TEACHER.name} ম্যাডামের চিঠি ও উপহার এখানে আসবে।</p>`;
    return;
  }
  card.innerHTML = `<p class="eyebrow">✉️ শিক্ষিকার চিঠি</p>
    ${gifts.map((g) => `<div class="msg gift">🎁 <b>+${bn(g.amount)} 🪙</b> ${g.note ? "— " + g.note : ""}</div>`).join("")}
    ${notes.map((n) => `<div class="msg">💬 ${n}</div>`).join("")}`;
}

// ---------------- Small helpers ----------------
// Run fn on click, and on Enter/Space for keyboard users
function onTap(el, fn) {
  el.addEventListener("click", fn);
  el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); fn(); } });
}

// Restart a CSS animation by removing and re-adding its class
function replayClass(el, name, ms = 700) {
  el.classList.remove(name);
  void el.offsetWidth;                    // forces the browser to notice the removal
  el.classList.add(name);
  clearTimeout(el["t_" + name]);
  el["t_" + name] = setTimeout(() => el.classList.remove(name), ms);
}

// Banners and stones pop in as they scroll into view (anything already on screen shows at once)
function revealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) { items.forEach((el) => el.classList.add("in")); return; }
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    seen.unobserve(e.target);
    setTimeout(() => e.target.classList.remove("reveal", "in"), 600);   // done: let hover effects take over
  }), { threshold: 0.15 });
  items.forEach((el) => {
    const box = el.getBoundingClientRect();
    if (box.top < innerHeight && box.bottom > 0) el.classList.add("in");   // already on screen: show now
    seen.observe(el);
  });
}

// Bring the student's current stone into view so they never have to hunt for it
function scrollToCurrentStep() {
  const current = document.querySelector(".pad.current");
  if (current) current.scrollIntoView({ block: "center" });
}

// ---------------- Start (kept at the bottom so everything above is ready first) ----------------
document.getElementById("nextWord").addEventListener("click", () => {
  const card = document.querySelector(".word-card");
  replayClass(card, "flip", 500);
  setTimeout(showRandomWord, 250);        // swap the word while the card is edge-on
});
onTap(document.getElementById("wordBig"), () => replayClass(document.getElementById("wordParts"), "pop", 1500));

if (requireRole("student")) {
  renderStudentShell("learn");
  setupChat();
  drawBuddy();
  drawPath();
  showRandomWord();
  drawQuest();
  drawTeacherCard();
  scrollToCurrentStep();
  revealOnScroll();
}
