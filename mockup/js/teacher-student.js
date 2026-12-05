/* teacher-student.js — one student's report, plus feedback and coin gifts. */

if (requireRole("teacher")) {
  document.getElementById("tName").textContent = TEACHER.name;
  document.getElementById("logoutBtn").addEventListener("click", logout);

  const id = new URLSearchParams(location.search).get("id") || "s1";
  const student = allStudents().find((s) => s.id === id);

  if (!student) {
    location.href = "teacher.html";
  } else {
    drawHead();
    drawReport();
    setupFeedback();
    setupGift();
  }

  // ---- header with the student's bondhu ----
  function drawHead() {
    const level = LEVELS[student.level - 1];
    const s = getState();
    const gifted = (s.giftLog[id] || []).reduce((sum, g) => sum + g.amount, 0);
    document.getElementById("head").innerHTML = `
      <div class="head-avatar">${bondhuSVG(student.bondhu)}</div>
      <div>
        <h1>${student.name}</h1>
        <p class="muted">${TEACHER.className} · বন্ধু: ${student.bondhu.name || "—"}</p>
        <span class="lv" style="background:${level.color}">লেভেল ${bn(student.level)} · ${level.name}</span>
        <span class="lv" style="background:#E0A100">🪙 ${bn(student.coins + (student.isMe ? 0 : gifted))}</span>
      </div>`;
  }

  // ---- progress report ----
  function drawReport() {
    const body = document.getElementById("reportBody");
    if (student.started === false) {
      body.innerHTML = `<p class="muted">${student.name} এখনো কোনো গল্প পড়েনি। প্রথম গল্প পড়লে রিপোর্ট এখানে আসবে।</p>`;
      return;
    }

    // weekly bars
    const max = Math.max(...student.trend);
    const bars = student.trend.map((v, i) => `
      <div class="wk"><div class="wk-bar" style="height:${(v / max) * 100}%"><b>${bn(v)}</b></div>
      <small>সপ্তাহ ${bn(i + 1)}</small></div>`).join("");

    // error pattern bars
    const patterns = PATTERNS.map((name, i) => `
      <div class="pat"><span>${name}</span>
        <div class="pat-track"><i class="h${student.heat[i]}" style="width:${12 + student.heat[i] * 29}%"></i></div></div>`).join("");

    // recent sessions (sample)
    const rows = student.trend.map((wcpm, i) => `
      <tr><td>${SAMPLE_DATES[i]}</td><td>${SAMPLE_PASSAGES[i]}</td><td><b>${bn(wcpm)}</b></td>
      <td>${bn(Math.min(99, student.acc - (3 - i) * 3))}%</td></tr>`).reverse().join("");

    body.innerHTML = `
      <div class="mini-kpis">
        <div><b>${bn(student.wcpm)}</b><small>সর্বশেষ WCPM</small></div>
        <div><b>${bn(student.acc)}%</b><small>ঠিক পড়া</small></div>
        <div><b>${bn(student.trend[3] - student.trend[0] >= 0 ? "+" : "")}${bn(student.trend[3] - student.trend[0])}</b><small>৪ সপ্তাহে পরিবর্তন</small></div>
      </div>

      <h3>WCPM — ৪ সপ্তাহ</h3>
      <div class="weeks">${bars}</div>

      <h3>কোন ধরনের ভুল বেশি?</h3>
      <div class="pats">${patterns}</div>

      ${student.check ? `<div class="check-box">⚠ <b>আপনার দেখা দরকার:</b> কয়েকটি শব্দ আমি নিশ্চিত হতে পারিনি — যেমন “ঘুড়িটা”। একবার শুনে ঠিক করে দিন।</div>` : ""}

      <h3>সাম্প্রতিক অনুশীলন</h3>
      <div class="table-scroll"><table class="plain-table">
        <thead><tr><th>তারিখ</th><th>গল্প</th><th>WCPM</th><th>ঠিক %</th></tr></thead>
        <tbody>${rows}</tbody></table></div>`;
  }

  document.getElementById("printBtn").addEventListener("click", () => window.print());

  // ---- feedback to the student ----
  function setupFeedback() {
    const quick = ["দারুণ অগ্রগতি! 🌟", "ড়/র একটু অভ্যাস করো", "প্রতিদিন ১০ মিনিট পড়ো", "জোরে ও স্পষ্ট করে পড়ো"];
    const text = document.getElementById("noteText");
    document.getElementById("quickNotes").innerHTML = quick.map((q) => `<button class="chip" type="button">${q}</button>`).join("");
    document.querySelectorAll("#quickNotes .chip").forEach((c) => c.addEventListener("click", () => (text.value = c.textContent)));

    document.getElementById("sendNote").addEventListener("click", () => {
      const msg = text.value.trim();
      if (!msg) { toast("আগে কিছু লেখো ✍️"); return; }
      const s = getState();
      const notes = { ...s.notes, [id]: [...(s.notes[id] || []), msg] };
      setState({ notes, inbox: student.isMe ? [...s.inbox, msg] : s.inbox });
      text.value = "";
      toast(`✅ ${student.name}-কে মতামত পাঠানো হয়েছে`);
      drawNoteLog();
    });
    drawNoteLog();
  }

  function drawNoteLog() {
    const list = (getState().notes[id] || []).slice().reverse();
    document.getElementById("noteLog").innerHTML = list.length
      ? `<h3>পাঠানো মতামত</h3>${list.map((n) => `<div class="msg">💬 ${n}</div>`).join("")}` : "";
  }

  // ---- gift coins ----
  function setupGift() {
    let amount = 25;
    const amounts = [10, 25, 50, 100];
    const box = document.getElementById("amounts");
    box.innerHTML = amounts.map((a) => `<button class="chip ${a === amount ? "on" : ""}" type="button" data-a="${a}">🪙 ${bn(a)}</button>`).join("");
    box.querySelectorAll(".chip").forEach((c) => c.addEventListener("click", () => {
      amount = +c.dataset.a;
      box.querySelectorAll(".chip").forEach((x) => x.classList.toggle("on", x === c));
    }));

    document.getElementById("sendGift").addEventListener("click", () => {
      const note = document.getElementById("giftNote").value.trim();
      const s = getState();
      const giftLog = { ...s.giftLog, [id]: [...(s.giftLog[id] || []), { amount, note }] };
      const changes = { giftLog };
      if (student.isMe) {                       // the logged-in demo student really receives it
        changes.coins = s.coins + amount;
        changes.gifts = [...s.gifts, { amount, note }];
      }
      setState(changes);
      document.getElementById("giftNote").value = "";
      toast(`🎁 ${student.name}-কে ${bn(amount)} কয়েন পাঠানো হয়েছে!`);
      confetti();
      drawGiftLog();
      drawHead();
    });
    drawGiftLog();
  }

  function drawGiftLog() {
    const list = (getState().giftLog[id] || []).slice().reverse();
    document.getElementById("giftLog").innerHTML = list.length
      ? `<h3>পাঠানো উপহার</h3>${list.map((g) => `<div class="msg gift">🎁 <b>+${bn(g.amount)} 🪙</b> ${g.note ? "— " + g.note : ""}</div>`).join("")}` : "";
  }
}
