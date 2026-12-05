/* teacher.js — the teacher's class overview. */

if (requireRole("teacher")) {
  document.getElementById("tName").textContent = TEACHER.name;
  document.getElementById("className").textContent = TEACHER.className;
  document.getElementById("schoolName").textContent = TEACHER.school;
  document.getElementById("joinCode").textContent = TEACHER.code;
  document.getElementById("logoutBtn").addEventListener("click", logout);

  const students = allStudents();      // includes a newly signed-up student, if any
  let filter = "all";

  drawKpis();
  drawGrid();

  // ---- top numbers ----
  function drawKpis() {
    const active = students.filter((s) => s.wcpm > 0);
    const avg = (key) => Math.round(active.reduce((sum, s) => sum + s[key], 0) / active.length);
    const needHelp = students.filter((s) => s.wcpm > 0 && s.level <= 2).length;
    const checks = students.filter((s) => s.check).length;

    document.getElementById("kpis").innerHTML = [
      ["#4D96FF", bn(students.length) + " জন", "ক্লাসে শিক্ষার্থী", "যোগ দিয়েছে"],
      ["#4CC768", bn(avg("wcpm")), "গড় WCPM", "▲ গত মাসের চেয়ে বেশি"],
      ["#FF9F1C", bn(needHelp) + " জন", "সাহায্য দরকার", "লেভেল ১–২"],
      ["#FF6B6B", bn(checks) + " জন", "আপনার দেখা দরকার", "কম নিশ্চিত শব্দ আছে"],
    ].map(([color, big, label, sub]) =>
      `<div class="kpi" style="--c:${color}"><div class="n">${big}</div><div class="l">${label}</div><div class="d">${sub}</div></div>`
    ).join("");
  }

  // ---- one card per student ----
  function drawGrid() {
    const list = students.filter((s) =>
      filter === "all" || (filter === "help" && s.wcpm > 0 && s.level <= 2) || (filter === "check" && s.check));

    document.getElementById("count").textContent = `(${bn(list.length)})`;
    document.getElementById("grid").innerHTML = list.map(cardHTML).join("") ||
      `<p class="muted center">কেউ নেই 🎉</p>`;
  }

  function cardHTML(s) {
    const level = LEVELS[s.level - 1];
    const up = s.trend[3] >= s.trend[0];
    return `
      <article class="stu-card ${s.isMe ? "is-new" : ""}">
        ${s.isMe ? '<span class="new-badge">🆕 নতুন যোগ দিয়েছে</span>' : ""}
        <div class="stu-top">
          <div class="stu-avatar">${bondhuSVG(s.bondhu)}</div>
          <div>
            <h3>${s.name}</h3>
            <span class="lv" style="background:${level.color}">লেভেল ${bn(s.level)} · ${level.name}</span>
          </div>
        </div>
        ${s.started === false
          ? `<p class="muted small">এখনো কোনো গল্প পড়েনি।</p>`
          : `<div class="stu-nums">
               <div><b>${bn(s.wcpm)}</b><small>WCPM</small></div>
               <div><b>${bn(s.acc)}%</b><small>ঠিক পড়া</small></div>
               <div>${sparkline(s.trend, up ? "#2E9E4A" : "#D94848")}<small>৪ সপ্তাহ</small></div>
             </div>`}
        ${s.check ? '<p class="flag">⚠ আপনার দেখা দরকার</p>' : ""}
        <div class="stu-actions">
          <a class="btn btn-sm btn-sky" href="teacher-student.html?id=${s.id}">📄 রিপোর্ট</a>
          <a class="btn btn-sm btn-ghost" href="teacher-student.html?id=${s.id}#feedback">💬 মতামত</a>
          <a class="btn btn-sm btn-sun" href="teacher-student.html?id=${s.id}#gift">🎁 কয়েন</a>
        </div>
      </article>`;
  }

  document.getElementById("filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    filter = btn.dataset.f;
    document.querySelectorAll("#filters .chip").forEach((c) => c.classList.toggle("on", c === btn));
    drawGrid();
  });
}
