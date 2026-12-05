/* login.js — welcome page. Nothing is checked or stored: any input "logs in". */

let role = "student";

// Row of cute animal friends at the bottom of the welcome art
const parade = [
  makeBondhu("tiger", "#FF9F1C", "happy", "cap", "bow"),
  makeBondhu("elephant", "#9D7BFF", "round", "party", "none"),
  makeBondhu("rabbit", "#FF8FB1", "heart", "flower", "none"),
  makeBondhu("cat", "#4D96FF", "star", "crown", "glasses"),
];
document.getElementById("parade").innerHTML =
  parade.map((cfg, i) => `<div class="parade-item" style="animation-delay:${i * 0.25}s">${bondhuSVG(cfg)}</div>`).join("");

// ---- Student / Teacher tabs ----
document.querySelectorAll(".role-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    role = tab.dataset.role;
    document.querySelectorAll(".role-tab").forEach((t) => t.classList.toggle("active", t === tab));
    document.getElementById("loginTitle").textContent = role === "student" ? "শিক্ষার্থী লগইন" : "শিক্ষক লগইন";
    document.getElementById("signupLine").innerHTML = role === "student"
      ? 'নতুন? <a class="text-link" href="signup.html">অ্যাকাউন্ট খোলো ও বন্ধু বানাও 🎨</a>'
      : "শিক্ষকের অ্যাকাউন্ট স্কুল থেকে দেওয়া হয়।";
  });
});

function goToDashboard() {
  if (role === "student") { startDemoStudent(); location.href = "student.html"; }
  else { startDemoTeacher(); location.href = "teacher.html"; }
}

document.getElementById("loginForm").addEventListener("submit", (e) => { e.preventDefault(); goToDashboard(); });

document.getElementById("demoStudent").addEventListener("click", () => { role = "student"; goToDashboard(); });
document.getElementById("demoTeacher").addEventListener("click", () => { role = "teacher"; goToDashboard(); });

document.getElementById("resetBtn").addEventListener("click", () => {
  resetDemo();
  toast("ডেমো রিসেট হয়েছে ✅");
});
