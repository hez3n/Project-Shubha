/* ------------------------------------------------------------------
   state.js — remembers the demo between pages.

   This is NOT a database or backend. It only keeps a few values
   (who is logged in, the bondhu's look, coins) in the browser's
   localStorage so the mockup can feel connected across pages.
   Clearing the browser data or pressing "Reset demo" wipes it.
------------------------------------------------------------------ */

const STATE_KEY = "shubha_mockup_state";

function blankState() {
  return {
    role: "",            // "student" | "teacher" | ""
    profile: null,       // { name, grade, school, teacherCode }
    bondhu: null,        // the student's animal friend
    coins: 0,
    streak: 0,
    node: 0,             // which step of the ladder the student is on
    todayReads: 0,
    owned: {             // items the student has unlocked
      eyes: ["round", "happy"],
      hat: ["none", "cap"],
      accessory: ["none", "bow"],
    },
    inbox: [],           // messages from the teacher to the student
    gifts: [],           // coin gifts from the teacher
    notes: {},           // feedback the teacher sent, by student id
    giftLog: {},         // gifts the teacher sent, by student id
  };
}

function getState() {
  try {
    return Object.assign(blankState(), JSON.parse(localStorage.getItem(STATE_KEY) || "{}"));
  } catch (e) {
    return blankState();
  }
}

function setState(changes) {
  const next = Object.assign(getState(), changes);
  localStorage.setItem(STATE_KEY, JSON.stringify(next));
  return next;
}

function resetDemo() {
  localStorage.removeItem(STATE_KEY);
  sessionStorage.clear();
}

// ---- One-click demo logins (for the pitch) ----
function startDemoStudent() {
  const s = getState();
  if (s.profile && s.bondhu) {            // a student already signed up — keep them
    setState({ role: "student" });
    return;
  }
  setState({
    role: "student",
    profile: { name: "আরিফ", grade: "৩", school: TEACHER.school, teacherCode: TEACHER.code },
    bondhu: makeBondhu("tiger", "#FF9F1C", "happy", "cap", "bow", "টাইগার"),
    coins: 120,
    streak: 5,
    node: 4,
    owned: {
      eyes: ["round", "happy", "sleepy"],
      hat: ["none", "cap", "flower"],
      accessory: ["none", "bow"],
    },
  });
}

function startDemoTeacher() {
  setState({ role: "teacher" });
}

// ---- The logged-in student as a row for the teacher's class list ----
function currentStudentRecord() {
  const s = getState();
  if (!s.profile || !s.bondhu) return null;
  const started = s.node > 0;
  return {
    id: "me",
    name: s.profile.name,
    level: Math.min(5, 1 + Math.floor(s.node / 3)),
    wcpm: started ? 36 : 0,
    acc: started ? 86 : 0,
    trend: started ? [30, 32, 34, 36] : [0, 0, 0, 0],
    heat: started ? [2, 2, 1, 1, 0] : [0, 0, 0, 0, 0],
    check: started ? 1 : 0,
    coins: s.coins,
    bondhu: s.bondhu,
    isMe: true,
    started,
  };
}

// All students the teacher can see
function allStudents() {
  const me = currentStudentRecord();
  return me ? [me, ...SAMPLE_STUDENTS] : SAMPLE_STUDENTS;
}
