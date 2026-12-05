/* ------------------------------------------------------------------
   common.js — small helpers shared by many pages.
------------------------------------------------------------------ */

// ---- Pop-up message at the bottom of the screen ----
function toast(message) {
  let box = document.getElementById("toast");
  if (!box) {
    box = document.createElement("div");
    box.id = "toast";
    document.body.appendChild(box);
  }
  box.textContent = message;
  box.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => box.classList.remove("show"), 2600);
}

// ---- Send people back to the welcome page if they are not logged in ----
function requireRole(role) {
  const s = getState();
  if (s.role !== role) { location.href = "index.html"; return false; }
  if (role === "student" && (!s.profile || !s.bondhu)) { location.href = "index.html"; return false; }
  return true;
}

function logout() {
  setState({ role: "" });
  location.href = "index.html";
}

// ---- Student pages: left menu + top bar with coins and streak ----
function renderStudentShell(active) {
  const s = getState();
  const links = [
    ["student.html", "learn", "🏠", "শেখা"],
    ["wardrobe.html", "wardrobe", "👕", "সাজঘর"],
    ["#chat", "chat", "💬", "বন্ধুর সাথে গল্প"],
  ];
  // One friendly top bar: logo, menu pills, then streak + coins
  document.getElementById("topnav").innerHTML = `
    <a class="logo" href="student.html">শুভা<small>Shubha</small></a>
    <nav class="pills">${links.map(([href, id, icon, label]) =>
      `<a href="${href}" class="pill-link ${id === active ? "active" : ""}" ${id === "chat" ? 'data-open-chat="1"' : ""}>
         <span>${icon}</span><b>${label}</b></a>`).join("")}
    </nav>
    <div class="top-right">
      <span class="stat" title="টানা কত দিন পড়েছ">🔥 <b>${bn(s.streak)}</b></span>
      <span class="stat coin" title="তোমার কয়েন">🪙 <b id="coinCount">${bn(s.coins)}</b></span>
      <button class="link-btn" id="logoutBtn" title="বের হই">↩</button>
    </div>`;
  document.getElementById("logoutBtn").addEventListener("click", logout);
}

// ---- Placeholder for chatting with the bondhu (NOT built yet) ----
function setupChat() {
  const s = getState();
  const panel = document.createElement("div");
  panel.className = "chat-panel";
  panel.id = "chatPanel";
  panel.hidden = true;
  panel.innerHTML = `
    <div class="chat-head">
      <span class="chat-avatar">${bondhuSVG(s.bondhu)}</span>
      <div><b>${s.bondhu.name || "বন্ধু"}</b><small>তোমার বন্ধু</small></div>
      <button class="chat-close" aria-label="বন্ধ করো">✕</button>
    </div>
    <div class="chat-body">
      <div class="chat-msg">হ্যালো ${s.profile.name}! 👋<br>আমি খুব শিগগির তোমার সাথে গল্প করতে পারব। অপেক্ষা করো! ✨</div>
      <div class="chat-soon">🚧 Coming soon — placeholder only</div>
    </div>
    <div class="chat-suggest">
      <button disabled>আজকের শব্দটা কী?</button><button disabled>একটা গল্প বলো</button>
    </div>
    <div class="chat-input"><input disabled placeholder="বন্ধুকে কিছু লেখো…"><button disabled>➤</button></div>`;
  document.body.appendChild(panel);

  const fab = document.createElement("button");
  fab.className = "chat-fab";
  fab.innerHTML = `<span>${bondhuSVG(s.bondhu)}</span>💬`;
  fab.setAttribute("aria-label", "বন্ধুর সাথে গল্প");
  document.body.appendChild(fab);

  const toggle = () => { panel.hidden = !panel.hidden; };
  fab.addEventListener("click", toggle);
  panel.querySelector(".chat-close").addEventListener("click", toggle);
  document.querySelectorAll("[data-open-chat]").forEach((a) =>
    a.addEventListener("click", (e) => { e.preventDefault(); toggle(); }));
}

// ---- A tiny sparkline picture for progress trends ----
function sparkline(values, color) {
  const w = 96, h = 30;
  const min = Math.min(...values) - 2, max = Math.max(...values) + 2;
  const points = values.map((v, i) => {
    const x = (i / (values.length - 1)) * (w - 8) + 4;
    const y = h - 4 - ((v - min) / (max - min)) * (h - 8);
    return [x, y];
  });
  const last = points[points.length - 1];
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <polyline points="${points.map((p) => p.join(",")).join(" ")}" fill="none" stroke="${color}"
              stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${last[0]}" cy="${last[1]}" r="4" fill="${color}"/></svg>`;
}

// ---- Confetti burst (just emoji falling) ----
function confetti() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const box = document.createElement("div");
  box.className = "confetti";
  const bits = ["🎉", "⭐", "🎈", "✨", "🌟", "🎊"];
  for (let i = 0; i < 28; i++) {
    const bit = document.createElement("i");
    bit.textContent = bits[i % bits.length];
    bit.style.left = Math.random() * 100 + "%";
    bit.style.animationDuration = 2.4 + Math.random() * 2.2 + "s";
    bit.style.animationDelay = Math.random() * 0.7 + "s";
    bit.style.fontSize = 18 + Math.random() * 20 + "px";
    box.appendChild(bit);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 6000);
}
