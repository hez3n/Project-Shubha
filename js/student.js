/* student.js — the student's home: ladder path, word of the day, quest, teacher notes. */

// ---------------- My bondhu card ----------------
function drawBuddy() {
  const s = getState();
  const level = LEVELS[Math.min(4, Math.floor(s.node / 3))];
  document.getElementById("buddyCard").innerHTML = `
    <div class="buddy-pic">${bondhuSVG(s.bondhu)}</div>
    <h3>${s.bondhu.name || "বন্ধু"}</h3>
    <span class="lv" style="background:${level.color}">${level.name}</span>
    <p class="small muted">${s.profile.name}-র বন্ধু · 🪙 ${bn(s.coins)}</p>
    <a class="btn btn-sm btn-sun" href="wardrobe.html">👕 সাজিয়ে দাও</a>`;
}

// ---------------- The path: a winding river with lily-pad steps ----------------
// Each unit is a village place. Steps sit on a river that bends left and right.
const RIVER_W = 360;      // width of the drawing area (steps are placed inside it)
const STEP_GAP = 118;     // vertical space between steps

function drawPath() {
  const s = getState();
  let step = 0;                       // counts every step on the whole path
  let passageNo = 0;                  // counts the reading steps (each reads its own passage)
  let html = "";

  UNITS.forEach((unit) => {
    const count = unit.nodes.length;
    const height = count * STEP_GAP + 30;

    // where each step sits (x wiggles left/right like a river)
    const points = unit.nodes.map((type, k) => ({
      x: RIVER_W / 2 + Math.sin((step + k) * 0.95) * 82,
      y: 62 + k * STEP_GAP,
    }));

    html += `<div class="scene" style="--c:${unit.color}">
               <div><b>${unit.title}</b><span>${unit.sub}</span></div>
               <div class="scene-art" aria-hidden="true">${unit.scene}</div>
             </div>
             <div class="river" style="height:${height}px">
               <svg class="river-svg" viewBox="0 0 ${RIVER_W} ${height}" preserveAspectRatio="none" aria-hidden="true">
                 <path class="river-bank" d="${riverPath(points, height)}"/>
                 <path class="river-water" d="${riverPath(points, height)}"/>
                 <path class="river-ripple" d="${riverPath(points, height)}"/>
               </svg>`;

    unit.nodes.forEach((type, k) => {
      const status = step < s.node ? "done" : step === s.node ? "current" : "locked";
      const icon = type === "chest" ? (status === "done" ? "🪙" : "🏺")
                 : status === "done" ? "🌸" : status === "current" ? "📖" : "🔒";
      const left = (points[k].x / RIVER_W) * 100;
      const passage = type === "read" ? PASSAGES[passageNo] : null;
      const label = passage ? passage.title : "উপহার 🎁";

      html += `<div class="step-wrap" style="left:${left}%; top:${points[k].y}px">`;
      if (status === "current") {
        html += `<div class="start-bubble">${type === "chest" ? "খোলো!" : "পড়ো!"}</div>
                 <div class="boat ${points[k].x > RIVER_W / 2 ? "left" : "right"}">${bondhuSVG(s.bondhu)}</div>`;
      }
      html += `<button class="pad ${status} ${type}" data-type="${type}" data-status="${status}" data-passage="${passage ? passageNo : ""}"
                       aria-label="${label}">${icon}</button>
               <span class="pad-label">${label}</span>
               </div>`;
      if (type === "read") passageNo++;
      step++;
    });

    html += `</div>`;
  });

  const col = document.getElementById("pathCol");
  col.innerHTML = html;
  col.querySelectorAll(".pad").forEach((pad) => pad.addEventListener("click", () => onNodeClick(pad)));
}

// A smooth curve that runs from the top, through every step, to the bottom
function riverPath(points, height) {
  const all = [{ x: points[0].x, y: 0 }, ...points, { x: points[points.length - 1].x, y: height }];
  let d = `M ${all[0].x} ${all[0].y}`;
  for (let i = 1; i < all.length - 1; i++) {
    const mid = { x: (all[i].x + all[i + 1].x) / 2, y: (all[i].y + all[i + 1].y) / 2 };
    d += ` Q ${all[i].x} ${all[i].y} ${mid.x} ${mid.y}`;
  }
  const last = all[all.length - 1];
  return d + ` L ${last.x} ${last.y}`;
}

function onNodeClick(node) {
  const { status, type, passage } = node.dataset;

  if (status === "locked") {
    node.classList.remove("shake"); void node.offsetWidth; node.classList.add("shake");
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
  document.getElementById("wordParts").textContent = w.parts;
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

// ---------------- Start (kept at the bottom so everything above is ready first) ----------------
document.getElementById("nextWord").addEventListener("click", showRandomWord);

if (requireRole("student")) {
  renderStudentShell("learn");
  setupChat();
  drawBuddy();
  drawPath();
  showRandomWord();
  drawQuest();
  drawTeacherCard();
  scrollToCurrentStep();
}

// Bring the student's current step into view so they never have to hunt for it
function scrollToCurrentStep() {
  const current = document.querySelector(".pad.current");
  if (current) current.scrollIntoView({ block: "center" });
}
