/* signup.js — 3 steps: info -> build bondhu -> welcome. Nothing is sent anywhere. */

// The bondhu being built (starts with a friendly default)
const myBondhu = makeBondhu("tiger", "#FF9F1C", "happy", "none", "none", "");
let profile = null;

function showStep(n) {
  [1, 2, 3].forEach((i) => (document.getElementById("step" + i).hidden = i !== n));
  document.querySelectorAll("#steps i").forEach((dot, i) => dot.classList.toggle("on", i < n));
  window.scrollTo({ top: 0 });
}

function refreshPreview() {
  drawBondhu(document.getElementById("preview"), myBondhu);
}

// ---- Step 1 -> 2 ----
document.getElementById("infoForm").addEventListener("submit", (e) => {
  e.preventDefault();
  profile = {
    name: document.getElementById("fName").value.trim() || "বন্ধু",
    grade: document.getElementById("fGrade").value,
    school: document.getElementById("fSchool").value.trim() || TEACHER.school,
    teacherCode: document.getElementById("fCode").value.trim() || TEACHER.code,
  };
  renderCustomizer(document.getElementById("customizer"), myBondhu, { shop: false, onChange: refreshPreview });
  refreshPreview();
  showStep(2);
});

// ---- Step 2 ----
document.getElementById("backTo1").addEventListener("click", () => showStep(1));
document.getElementById("bName").addEventListener("input", (e) => (myBondhu.name = e.target.value));

document.getElementById("toStep3").addEventListener("click", () => {
  myBondhu.name = myBondhu.name.trim() || "বন্ধু";

  // Save the new student in the browser so the other pages can show them.
  const fresh = blankState();
  setState({
    role: "student",
    profile: profile,
    bondhu: { ...myBondhu },
    coins: 50,                 // welcome gift
    streak: 0,
    node: 0,
    todayReads: 0,
    owned: fresh.owned,
    inbox: [],
    gifts: [],
  });

  drawBondhu(document.getElementById("doneStage"), myBondhu);
  document.getElementById("doneTitle").textContent = `স্বাগতম, ${profile.name}!`;
  document.getElementById("doneText").innerHTML =
    `${myBondhu.name} তোমার জন্য অপেক্ষা করছে। 🎁 স্বাগত উপহার: <b>৫০ 🪙</b><br>
     তুমি যোগ দিয়েছ: <b>${TEACHER.className}</b> (শিক্ষিকা ${TEACHER.name})`;
  showStep(3);
  confetti();
});
