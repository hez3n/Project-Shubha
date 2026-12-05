/* ------------------------------------------------------------------
   read.js — the reading screen.

   MOCKUP ONLY: there is NO microphone access and NO speech
   recognition here. When the child presses the mic, a scripted
   animation highlights one word at a time and shows pre-written
   feedback (taken from the PASSAGES in data.js).
   Real recording + speech analysis is built after the competition's
   build window opens (11 Dec 2026, 12:00 PM).
------------------------------------------------------------------ */

if (requireRole("student")) {
  const me = getState();
  const params = new URLSearchParams(location.search);
  const passage = PASSAGES[Math.min(Math.max(+params.get("p") || 0, 0), PASSAGES.length - 1)];   // which story
  const WORDS_IN_PASSAGE = passage.words;
  const passageEl = document.getElementById("passage");
  const mic = document.getElementById("mic");
  const MS_PER_WORD = 650;

  let wordEls = [];
  let index = 0;            // which word is being "read"
  let seconds = 0;
  let readingState = "idle";   // idle | reading | done
  let clock = null;
  let stepper = null;

  // draw the bondhu friend + passage
  drawBondhu(document.getElementById("listener"), me.bondhu);
  drawBondhu(document.getElementById("thinker"), me.bondhu);
  document.getElementById("storyTitle").textContent = `${passage.emoji} ${passage.title}`;
  passageEl.innerHTML = WORDS_IN_PASSAGE.map((p, i) => `<span class="w" data-i="${i}">${p.word}</span>`).join(" ");
  wordEls = [...passageEl.querySelectorAll(".w")];

  const say = (text) => (document.getElementById("say").textContent = text);
  const clockText = (s) => bn(String(Math.floor(s / 60)).padStart(2, "0")) + ":" + bn(String(s % 60).padStart(2, "0"));

  function startReading() {
    readingState = "reading";
    mic.classList.add("rec");
    document.getElementById("micIcon").textContent = "⏹️";
    document.getElementById("micLabel").textContent = "পড়ছ… শেষ হলে আবার চাপ দাও";
    document.getElementById("wave").classList.add("on");
    document.getElementById("listener").classList.add("listening");
    document.getElementById("hint").textContent = "জোরে জোরে পড়ো — হলুদ শব্দটা এখন তুমি পড়ছ!";

    clock = setInterval(() => { seconds++; document.getElementById("timer").textContent = clockText(seconds); }, 1000);
    nextWord();
    stepper = setInterval(nextWord, MS_PER_WORD);
  }

  // Highlight the next word, and give instant feedback on the one just finished
  function nextWord() {
    if (index > 0) giveFeedback(index - 1);
    if (index >= wordEls.length) { finish(); return; }

    wordEls[index].classList.add("now");
    wordEls[index].scrollIntoView({ block: "nearest", behavior: "smooth" });
    document.getElementById("bar").style.width = (index / wordEls.length) * 100 + "%";
    index++;
  }

  // Colour the finished word and let the bondhu react (scripted from the passage data)
  function giveFeedback(i) {
    const p = WORDS_IN_PASSAGE[i];
    wordEls[i].classList.remove("now");
    wordEls[i].classList.add("fb-" + p.status);
    if (p.status === "ok") {
      if (i % 7 === 6) say(["দারুণ! 🎉", "বাহ্, কী সুন্দর! 🌟", "একদম ঠিক পথে! 🚀"][(i / 7) | 0] || "শাবাশ! 👏");
    } else if (p.status === "wrong") say(`“${p.word}” আবার একবার বলবে? 🙂`);
    else if (p.status === "skip") say("একটা শব্দ বাদ পড়ল, সমস্যা নেই! 👍");
    else if (p.status === "hes") say("ধীরে ধীরে — তুমি পারবে! 💪");
    else if (p.status === "check") say("এটা শিক্ষক শুনে দেখবেন 👂");
  }

  function finish() {
    if (readingState !== "reading") return;
    readingState = "done";
    clearInterval(clock); clearInterval(stepper);
    document.getElementById("bar").style.width = "100%";
    document.getElementById("wave").classList.remove("on");
    document.getElementById("analysing").hidden = false;
    setTimeout(() => (location.href = "result.html" + location.search), 2200);
  }

  mic.addEventListener("click", () => {
    if (readingState === "idle") startReading();
    else if (readingState === "reading") finish();
  });
}
