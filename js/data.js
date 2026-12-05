/* ------------------------------------------------------------------
   data.js — hard-coded SAMPLE DATA for the static mockup.
   Nothing here is real: no database, no API. Just plain JS objects.
------------------------------------------------------------------ */

// ---- Helpers ----
const BN_DIGITS = "০১২৩৪৫৬৭৮৯";
function bn(n) {                       // 12 -> ১২
  return String(n).replace(/\d/g, (d) => BN_DIGITS[d]);
}

// ---- Bondhu (animal friend) building blocks ----
const ANIMALS = [
  { id: "tiger", name: "বাঘ" },
  { id: "elephant", name: "হাতি" },
  { id: "rabbit", name: "খরগোশ" },
  { id: "cat", name: "বিড়াল" },
];

const COLORS = ["#FF9F1C", "#9D7BFF", "#FF8FB1", "#4D96FF", "#4CC768", "#FF6B6B", "#FFD23F", "#9AA5B1"];

// cost 0 = free from the start. Others are unlocked with coins earned by reading.
const ITEMS = {
  eyes: [
    { id: "round", name: "গোল", icon: "👀", cost: 0 },
    { id: "happy", name: "হাসি", icon: "😊", cost: 0 },
    { id: "sleepy", name: "ঘুমু", icon: "😴", cost: 20 },
    { id: "star", name: "তারা", icon: "🤩", cost: 40 },
    { id: "heart", name: "ভালোবাসা", icon: "😍", cost: 60 },
  ],
  hat: [
    { id: "none", name: "কিছু না", icon: "🚫", cost: 0 },
    { id: "cap", name: "টুপি", icon: "🧢", cost: 0 },
    { id: "flower", name: "ফুল", icon: "🌸", cost: 30 },
    { id: "party", name: "পার্টি", icon: "🥳", cost: 40 },
    { id: "wizard", name: "জাদুকর", icon: "🧙", cost: 80 },
    { id: "crown", name: "মুকুট", icon: "👑", cost: 120 },
  ],
  accessory: [
    { id: "none", name: "কিছু না", icon: "🚫", cost: 0 },
    { id: "bow", name: "বো-টাই", icon: "🎀", cost: 0 },
    { id: "glasses", name: "চশমা", icon: "👓", cost: 40 },
    { id: "scarf", name: "মাফলার", icon: "🧣", cost: 60 },
    { id: "headphones", name: "হেডফোন", icon: "🎧", cost: 90 },
  ],
};
const CATEGORY_TITLES = { eyes: "👁️ চোখ", hat: "🎩 টুপি", accessory: "✨ সাজ" };

function makeBondhu(animal, color, eyes, hat, accessory, name) {
  return { animal, color, eyes, hat, accessory, name: name || "" };
}

// ---- Teacher ----
const TEACHER = {
  name: "রহিমা খাতুন",
  school: "শহীদ স্মৃতি সরকারি প্রাথমিক বিদ্যালয় (নমুনা)",
  className: "তৃতীয় শ্রেণি · শাখা ক",
  code: "SHUBHA-3A",
};

// ---- Reading levels ----
const LEVELS = [
  { n: 1, name: "শুরু", color: "#FF6B6B" },
  { n: 2, name: "বাড়ছে", color: "#FF9F1C" },
  { n: 3, name: "ঠিকঠাক", color: "#4CC768" },
  { n: 4, name: "দ্রুত", color: "#4D96FF" },
  { n: 5, name: "তারকা", color: "#9D7BFF" },
];

// ---- Error patterns (Bangla-specific) ----
const PATTERNS = ["যুক্তবর্ণ", "কার", "ফলা", "ড়/র", "অনুমান"];

const ERR_TYPES = {
  kar:   { icon: "া", color: "#FF8A3D", title: "কার-এর ভুল", tip: "শব্দের কার বদলে গেছে। শব্দটা আস্তে আস্তে ভেঙে পড়ো!" },
  look:  { icon: "ড়", color: "#9D7BFF", title: "দেখতে একই রকম অক্ষর", tip: "ড় আর র দেখতে প্রায় এক! ড়-এর নিচে একটা ফুটকি থাকে। 👀" },
  conj:  { icon: "ক্ষ", color: "#E8613C", title: "যুক্তবর্ণের ভুল", tip: "দুটো অক্ষর জোড়া লেগে আছে। জোড়া ভেঙে ভেঙে আস্তে পড়ো, তারপর জোড়া লাগাও! 🧩" },
  skip:  { icon: "→", color: "#8a8da3", title: "শব্দ বাদ পড়েছে", tip: "আঙুল দিয়ে প্রতিটি শব্দ ছুঁয়ে ছুঁয়ে পড়ো। ☝️" },
  hes:   { icon: "…", color: "#4D96FF", title: "থেমে থেমে পড়া", tip: "বড় শব্দে একটু সময় লেগেছে। আর একটু অভ্যাসেই সহজ হবে! 💪" },
  check: { icon: "?", color: "#E0A100", title: "শিক্ষক দেখবেন", tip: "আমি নিশ্চিত হতে পারিনি। শিক্ষক শুনে ঠিক করে দেবেন।" },
};

// ---- Reading passages (original text written for this mockup) ----
// Each ladder step is one passage the student reads aloud. For the mockup, the
// "result" of each reading is pre-written. Nothing is calculated here; real scoring is built later.
//   result = the numbers shown on the report (WCPM, accuracy, words correct, stars, coin reward)
//   marks  = { wordNumber: [status, heard, errorType] }
//   status: wrong | skip | hes (hesitated) | check (teacher should listen). Unmarked words are correct.
function makePassage(title, emoji, level, result, text, marks) {
  const words = text.split(" ").map((word, i) => {
    const [status, heard, type] = marks[i] || ["ok", word, ""];
    return { word, status, heard, type };
  });
  return { title, emoji, level, result, words };
}

const PASSAGES = [
  makePassage("পুকুরের মাছ", "🐟", 1,
    { wcpm: 36, accuracy: 92, correct: 12, total: 13, stars: 4, coins: 25 },
    "পুকুরে একটা মাছ আছে। মাছটা ছোট। মাছটা জলে সাঁতার কাটে। আমি মাছটাকে ভালোবাসি।",
    { 8: ["hes", "সাঁ…তার", "hes"], 11: ["wrong", "মাছটা", "kar"] }),

  makePassage("হাঁসের ছানা", "🦆", 1,
    { wcpm: 35, accuracy: 93, correct: 13, total: 14, stars: 4, coins: 25 },
    "মা হাঁসের সাথে ছানারা পুকুরে নামে। ছানারা ছোট ছোট। তারা প্যাঁক প্যাঁক করে ডাকে।",
    { 1: ["wrong", "হাসের", "kar"], 11: ["hes", "প্যাঁ…ক", "hes"] }),

  makePassage("রিমি আর লাল ঘুড়ি", "🪁", 2,
    { wcpm: 36, accuracy: 86, correct: 25, total: 29, stars: 3, coins: 20 },
    "রিমি আর তার ছোট ভাই টুটুল সকালে মাঠে গেল। মাঠে একটা লাল ঘুড়ি উড়ছিল। টুটুল হাত তুলে বলল, “আপু, ঘুড়িটা কত উঁচুতে!” রিমি হেসে বলল, “চলো, আমরাও ঘুড়ি ওড়াই।”",
    { 6: ["wrong", "সকাল", "kar"], 12: ["wrong", "ঘুরি", "look"], 15: ["skip", "", "skip"],
      19: ["check", "ঘুরিটা?", "check"], 21: ["wrong", "উচুতে", "kar"], 26: ["hes", "আ…মরাও", "hes"] }),

  makePassage("ধানক্ষেতে সকাল", "🌾", 2,
    { wcpm: 32, accuracy: 88, correct: 14, total: 16, stars: 3, coins: 20 },
    "ভোর হলে কৃষক ধানক্ষেতে যান। সোনালি ধান বাতাসে দোলে। পাখিরা গান গায়। কৃষকের মুখে হাসি ফোটে।",
    { 2: ["wrong", "কৃসক", "conj"], 3: ["hes", "ধান…ক্ষেতে", "hes"], 5: ["wrong", "সোনালী", "kar"], 12: ["check", "কৃষকের?", "check"] }),

  makePassage("বৃষ্টির দিনে", "🌧️", 2,
    { wcpm: 34, accuracy: 89, correct: 16, total: 18, stars: 3, coins: 20 },
    "আজ সারাদিন বৃষ্টি হচ্ছে। আকাশ কালো মেঘে ঢাকা। আমি জানালার পাশে বসে আছি। টিনের চালে ঝমঝম শব্দ হচ্ছে।",
    { 2: ["wrong", "বিষ্টি", "conj"], 10: ["skip", "", "skip"], 15: ["hes", "ঝম…ঝম", "hes"], 16: ["check", "সব্দ?", "check"] }),

  makePassage("মাঝি ভাইয়ের নৌকা", "⛵", 3,
    { wcpm: 37, accuracy: 91, correct: 21, total: 23, stars: 4, coins: 25 },
    "নদীর ঘাটে মাঝি ভাইয়ের নৌকা বাঁধা আছে। সকালে সে যাত্রী নিয়ে নদী পার হয়। স্রোতের টানে নৌকা দুলতে থাকে। সন্ধ্যায় মাঝি ঘরে ফেরে।",
    { 4: ["wrong", "নোকা", "kar"], 9: ["hes", "যা…ত্রী", "hes"], 14: ["wrong", "সোতের", "conj"], 19: ["check", "সন্ধায়?", "check"] }),

  makePassage("নদীর ওপারে", "🏞️", 3,
    { wcpm: 30, accuracy: 86, correct: 18, total: 21, stars: 3, coins: 20 },
    "নদীর ওপারে একটা ছোট্ট গ্রাম আছে। সেখানে সবুজ মাঠ আর বড় বড় গাছ। রাখাল ছেলেরা গরু চরায়। বিকেলে তারা বাঁশি বাজায়।",
    { 3: ["wrong", "ছোট", "conj"], 4: ["hes", "গ…রাম", "hes"], 10: ["wrong", "বর", "look"], 16: ["check", "চরায়?", "check"], 19: ["wrong", "বাশি", "kar"] }),

  makePassage("আমবাগানের দুপুর", "🥭", 4,
    { wcpm: 44, accuracy: 84, correct: 16, total: 19, stars: 2, coins: 15 },
    "গ্রীষ্মের দুপুরে আমবাগানে ঠান্ডা ছায়া থাকে। গাছে গাছে পাকা আম ঝুলছে। ছেলেমেয়েরা আম কুড়াতে আসে। সবাই মিলে আনন্দে হাসে।",
    { 0: ["wrong", "গ্রিস্মের", "conj"], 3: ["hes", "ঠান…ডা", "hes"], 11: ["check", "ছেলেমেয়েরা?", "check"],
      13: ["wrong", "কুরাতে", "look"], 17: ["wrong", "আনদে", "conj"] }),

  makePassage("বন্ধুর জন্মদিন", "🎂", 4,
    { wcpm: 38, accuracy: 86, correct: 19, total: 22, stars: 3, coins: 20 },
    "আজ আমার বন্ধু সুমির জন্মদিন। আমরা সবাই তার বাড়িতে গেলাম। সুমি কেক কাটল আর আমরা হাততালি দিলাম। সে আমাদের সবাইকে মিষ্টি খাওয়াল।",
    { 2: ["hes", "ব…ন্ধু", "hes"], 4: ["wrong", "জনদিন", "conj"], 8: ["wrong", "বারিতে", "look"], 15: ["check", "হাততালী?", "check"], 20: ["wrong", "মিস্টি", "conj"] }),

  makePassage("আমাদের বিদ্যালয়", "🏫", 5,
    { wcpm: 47, accuracy: 88, correct: 22, total: 25, stars: 3, coins: 20 },
    "আমাদের বিদ্যালয়ের সামনে একটা বিশাল বটগাছ আছে। প্রতিদিন সকালে আমরা সেখানে সারি বেঁধে দাঁড়াই এবং জাতীয় সংগীত গাই। তারপর শিক্ষকরা আমাদের নতুন নতুন কথা শেখান।",
    { 1: ["hes", "বিদ্যা…লয়ের", "hes"], 7: ["wrong", "পরতিদিন", "conj"], 12: ["wrong", "বেধে", "kar"], 16: ["check", "সঙ্গীত?", "check"], 19: ["wrong", "শিক্কোরা", "conj"] }),
];

// ---- Learning path (the "ladder") ----
// "read" = a reading passage, "chest" = a reward chest
// Each unit is a place in a Bangladeshi village. "scene" is the decoration shown on its banner.
// "read" = a passage to read aloud, "chest" = a reward pot.
// The n-th "read" step on the whole ladder uses PASSAGES[n].
const UNITS = [
  { title: "পুকুরপাড়", sub: "ইউনিট ১ · সহজ গল্প", scene: "🪷🐸🦆", color: "#2FB67C", nodes: ["read", "read", "chest"] },
  { title: "ধানক্ষেত", sub: "ইউনিট ২ · ছোট ছোট বাক্য", scene: "🌾🐦🌤️", color: "#E8A317", nodes: ["read", "read", "read", "chest"] },
  { title: "নদীর ঘাট", sub: "ইউনিট ৩ · লম্বা বাক্য", scene: "⛵🐟🌊", color: "#2F9BE0", nodes: ["read", "read", "chest"] },
  { title: "আমবাগান", sub: "ইউনিট ৪ · যুক্তবর্ণের গল্প", scene: "🥭🦜🌳", color: "#E8613C", nodes: ["read", "read", "read", "chest"] },
];

// ---- Word of the day (a random one is shown each visit) ----
const WORDS = [
  { word: "আকাশ", meaning: "Sky", example: "আকাশে নীল মেঘ ভাসছে।", parts: "আ · কা · শ" },
  { word: "প্রজাপতি", meaning: "Butterfly", example: "বাগানে একটা প্রজাপতি উড়ছে।", parts: "প্র · জা · প · তি" },
  { word: "নদী", meaning: "River", example: "নদীতে নৌকা চলছে।", parts: "ন · দী" },
  { word: "বিদ্যালয়", meaning: "School", example: "আমরা রোজ বিদ্যালয়ে যাই।", parts: "বি · দ্যা · ল · য়" },
  { word: "স্বপ্ন", meaning: "Dream", example: "আমি বড় হওয়ার স্বপ্ন দেখি।", parts: "স্ব · প্ন" },
  { word: "উজ্জ্বল", meaning: "Bright", example: "আজ সূর্যটা খুব উজ্জ্বল।", parts: "উ · জ্জ্বল" },
  { word: "বন্ধু", meaning: "Friend", example: "টিয়া আমার ভালো বন্ধু।", parts: "ব · ন্ধু" },
  { word: "ঘুড়ি", meaning: "Kite", example: "লাল ঘুড়িটা আকাশে উড়ছে।", parts: "ঘু · ড়ি" },
];

// ---- Sample students enrolled under the teacher ----
// heat = how often each pattern (PATTERNS order) caused errors: 0 none … 3 a lot
const SAMPLE_STUDENTS = [
  { id: "s1",  name: "আরিফ",     level: 4, wcpm: 62, acc: 96, trend: [48, 52, 58, 62], heat: [0, 0, 0, 1, 0], check: 0, coins: 210, bondhu: makeBondhu("tiger", "#FF9F1C", "star", "crown", "glasses", "টাইগার") },
  { id: "s2",  name: "নুসরাত",   level: 5, wcpm: 71, acc: 98, trend: [60, 64, 68, 71], heat: [0, 0, 0, 0, 0], check: 0, coins: 340, bondhu: makeBondhu("rabbit", "#FF8FB1", "heart", "flower", "bow", "বানি") },
  { id: "s3",  name: "রাকিব",    level: 1, wcpm: 24, acc: 71, trend: [20, 19, 23, 24], heat: [3, 3, 2, 2, 3], check: 1, coins: 35,  bondhu: makeBondhu("elephant", "#9D7BFF", "round", "cap", "none", "হাতু") },
  { id: "s4",  name: "তানিয়া",  level: 3, wcpm: 45, acc: 90, trend: [38, 40, 43, 45], heat: [1, 1, 0, 1, 0], check: 0, coins: 120, bondhu: makeBondhu("cat", "#4D96FF", "happy", "party", "scarf", "মিনি") },
  { id: "s5",  name: "সাকিব",    level: 2, wcpm: 33, acc: 82, trend: [24, 27, 30, 33], heat: [2, 1, 3, 2, 1], check: 0, coins: 70,  bondhu: makeBondhu("tiger", "#FF6B6B", "round", "cap", "bow", "লালু") },
  { id: "s6",  name: "মেহেরুন",  level: 4, wcpm: 52, acc: 94, trend: [47, 49, 51, 52], heat: [1, 0, 0, 0, 0], check: 0, coins: 180, bondhu: makeBondhu("cat", "#FFD23F", "sleepy", "wizard", "none", "সানি") },
  { id: "s7",  name: "ফাহিম",    level: 1, wcpm: 28, acc: 76, trend: [30, 26, 27, 28], heat: [2, 3, 2, 3, 2], check: 1, coins: 45,  bondhu: makeBondhu("elephant", "#4CC768", "happy", "none", "none", "গজু") },
  { id: "s8",  name: "জান্নাত",  level: 3, wcpm: 41, acc: 88, trend: [34, 37, 40, 41], heat: [1, 1, 1, 0, 1], check: 0, coins: 95,  bondhu: makeBondhu("rabbit", "#9D7BFF", "round", "flower", "none", "পুসি") },
  { id: "s9",  name: "রিয়াদ",    level: 2, wcpm: 36, acc: 85, trend: [29, 31, 34, 36], heat: [2, 2, 1, 2, 0], check: 0, coins: 80,  bondhu: makeBondhu("tiger", "#4D96FF", "happy", "cap", "none", "ব্লু") },
  { id: "s10", name: "সুমাইয়া", level: 3, wcpm: 47, acc: 92, trend: [41, 43, 45, 47], heat: [0, 1, 0, 1, 0], check: 0, coins: 150, bondhu: makeBondhu("cat", "#FF8FB1", "heart", "party", "bow", "পিঙ্কি") },
  { id: "s11", name: "তামিম",    level: 2, wcpm: 31, acc: 79, trend: [27, 29, 29, 31], heat: [3, 1, 2, 3, 1], check: 1, coins: 60,  bondhu: makeBondhu("elephant", "#FF9F1C", "round", "cap", "none", "বাবু") },
  { id: "s12", name: "ইশরাত",   level: 4, wcpm: 56, acc: 95, trend: [50, 52, 55, 56], heat: [1, 0, 1, 0, 0], check: 0, coins: 200, bondhu: makeBondhu("rabbit", "#4CC768", "star", "none", "glasses", "গ্রিনি") },
];

// Recent practice sessions shown on a student's report (sample)
const SAMPLE_DATES = ["১১ নভেম্বর", "১৮ নভেম্বর", "২৫ নভেম্বর", "২ ডিসেম্বর"];
const SAMPLE_PASSAGES = ["পুকুরের মাছ", "হাঁসের ছানা", "রিমি আর লাল ঘুড়ি", "ধানক্ষেতে সকাল"];
