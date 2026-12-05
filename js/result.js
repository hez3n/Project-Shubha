/* result.js — shows the (pre-written) fluency report for the passage just read, and gives the coin reward. */

if (requireRole("student")) {
  const me = getState();
  const params = new URLSearchParams(location.search);
  const passageNo = Math.min(Math.max(+params.get("p") || 0, 0), PASSAGES.length - 1);
  const passage = PASSAGES[passageNo];
  const words = passage.words;
  const result = passage.result;                       // pre-written WCPM, accuracy, stars, coins
  const level = LEVELS[passage.level - 1];

  drawBondhu(document.getElementById("resultChar"), me.bondhu);
  drawBondhu(document.getElementById("wdChar"), me.bondhu);
  document.getElementById("cheer").textContent = `দারুণ পড়েছ, ${me.profile.name}!`;

  // ---- score cards ----
  document.getElementById("starsText").textContent = `${bn(result.stars)}টি তারা`;
  document.getElementById("stars").innerHTML = [1, 2, 3, 4, 5].map((n) => `<span class="${n <= result.stars ? "on" : ""}">★</span>`).join("");
  document.getElementById("levelBadge").textContent = `লেভেল ${bn(level.n)} · ${level.name}`;
  document.getElementById("coinsText").textContent = `+${bn(result.coins)}`;
  document.getElementById("mWcpm").textContent = bn(result.wcpm);
  document.getElementById("mAcc").textContent = bn(result.accuracy) + "%";
  document.getElementById("mWords").innerHTML = `${bn(result.correct)}<small>/${bn(result.total)}</small>`;
  document.getElementById("resTitle").textContent = `${passage.emoji} ${passage.title} — রঙে রঙে`;
  document.getElementById("againBtn").href = "read.html" + location.search;

  // ---- colour-coded passage ----
  const box = document.getElementById("resultPassage");
  box.innerHTML = words.map((p, i) =>
    `<span class="rw ${p.status}" tabindex="0" role="button" data-i="${i}">${p.word}</span>`).join(" ");

  box.querySelectorAll(".rw").forEach((el) => {
    const pick = () => showWord(+el.dataset.i, el);
    el.addEventListener("click", pick);
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });

  function showWord(i, el) {
    box.querySelectorAll(".picked").forEach((x) => x.classList.remove("picked"));
    el.classList.add("picked");
    const p = words[i];
    const body = document.getElementById("wdBody");
    if (p.status === "ok") {
      body.innerHTML = `<div class="cmp"><span>${p.word}</span><span class="tag ok">✓ ঠিক পড়েছ!</span></div>`;
      return;
    }
    const e = ERR_TYPES[p.type];
    const heard = p.status === "skip" ? "— (শোনা যায়নি)" : p.heard;
    body.innerHTML = `
      <div class="cmp"><span>লেখা: ${p.word}</span><span>→</span><span>শুনেছি: ${heard}</span>
        <span class="tag ${p.status}">${e.title}</span></div>
      <p class="small">${e.tip}</p>`;
  }

  // ---- error summary ----
  const counts = {};
  words.forEach((p) => { if (p.type) counts[p.type] = (counts[p.type] || 0) + 1; });
  document.getElementById("errList").innerHTML = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([type, n]) => {
      const e = ERR_TYPES[type];
      return `<div class="err">
        <div class="err-ico" style="background:${e.color}">${e.icon}</div>
        <div><b>${e.title}</b><p>${e.tip}</p></div>
        <div class="err-count">${bn(n)}টি</div></div>`;
    }).join("") || `<p class="muted">কোনো ভুল নেই — দারুণ! 🎉</p>`;

  // ---- "Continue" gives the coins and moves one step up the ladder ----
  document.getElementById("continueBtn").addEventListener("click", () => {
    const s = getState();
    const practice = params.get("practice");          // re-reading an old story: no reward
    if (!practice) {
      setState({
        coins: s.coins + result.coins,
        node: s.node + 1,
        todayReads: s.todayReads + 1,
        streak: Math.max(s.streak, 1),
      });
    }
    location.href = "student.html";
  });

  confetti();
}
