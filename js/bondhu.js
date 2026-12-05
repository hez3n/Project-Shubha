/* ------------------------------------------------------------------
   bondhu.js — draws the animal friend ("bondhu") as an SVG picture
   and builds the "dress up your bondhu" picker.
   Pure drawing code: no AI, no network.
------------------------------------------------------------------ */

// Make a colour lighter (amount > 0) or darker (amount < 0)
function shade(hex, amount) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c) => Math.round(amount < 0 ? c * (1 + amount) : c + (255 - c) * amount);
  const parts = [n >> 16, (n >> 8) & 255, n & 255].map((c) => mix(c).toString(16).padStart(2, "0"));
  return "#" + parts.join("");
}

// ---- Ears (drawn behind the head) ----
const EARS = {
  tiger: (c, d, l) => `
    <circle cx="26" cy="32" r="15" fill="${c}"/><circle cx="94" cy="32" r="15" fill="${c}"/>
    <circle cx="26" cy="33" r="8" fill="${l}"/><circle cx="94" cy="33" r="8" fill="${l}"/>`,
  elephant: (c, d, l) => `
    <circle cx="20" cy="62" r="23" fill="${d}"/><circle cx="100" cy="62" r="23" fill="${d}"/>
    <circle cx="20" cy="62" r="14" fill="${l}"/><circle cx="100" cy="62" r="14" fill="${l}"/>`,
  rabbit: (c, d, l) => `
    <ellipse cx="40" cy="12" rx="11" ry="30" fill="${c}"/><ellipse cx="80" cy="12" rx="11" ry="30" fill="${c}"/>
    <ellipse cx="40" cy="14" rx="5.5" ry="21" fill="#FFB3C7"/><ellipse cx="80" cy="14" rx="5.5" ry="21" fill="#FFB3C7"/>`,
  cat: (c, d, l) => `
    <polygon points="20,52 26,12 56,32" fill="${c}"/><polygon points="100,52 94,12 64,32" fill="${c}"/>
    <polygon points="28,42 31,22 46,32" fill="#FFB3C7"/><polygon points="92,42 89,22 74,32" fill="#FFB3C7"/>`,
};

// ---- Face details that are different for each animal ----
const FACES = {
  tiger: (c, d, l) => `
    <path d="M60 26V40M49 28L52 40M71 28L68 40" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
    <path d="M21 58L33 62M20 72L33 72M99 58L87 62M100 72L87 72" stroke="${d}" stroke-width="5" stroke-linecap="round"/>
    <ellipse cx="60" cy="82" rx="22" ry="15" fill="${l}"/>
    <path d="M53 74h14l-7 8z" fill="#FF6B81"/>
    <path d="M60 82Q60 90 52 90M60 82Q60 90 68 90" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  elephant: (c, d, l) => `
    <path d="M49 74Q49 114 68 109Q78 106 73 97Q64 101 64 74Z" fill="${c}"/>
    <path d="M52 92Q58 96 64 92M52 99Q58 103 65 99" stroke="${d}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    <path d="M38 76Q34 90 43 92Q45 83 45 76Z" fill="#fff"/><path d="M82 76Q86 90 77 92Q75 83 75 76Z" fill="#fff"/>`,
  rabbit: (c, d, l) => `
    <ellipse cx="60" cy="82" rx="22" ry="15" fill="${l}"/>
    <path d="M54 74h12l-6 7z" fill="#FF6B81"/>
    <path d="M60 81Q60 90 52 90M60 81Q60 90 68 90" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <rect x="54" y="89" width="5.5" height="9" rx="2" fill="#fff" stroke="${d}" stroke-width="1.5"/>
    <rect x="60.5" y="89" width="5.5" height="9" rx="2" fill="#fff" stroke="${d}" stroke-width="1.5"/>`,
  cat: (c, d, l) => `
    <ellipse cx="60" cy="82" rx="21" ry="14" fill="${l}"/>
    <path d="M55 75h10l-5 6z" fill="#FF6B81"/>
    <path d="M60 81Q60 89 52 88M60 81Q60 89 68 88" stroke="${d}" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M12 74L34 78M12 86L34 84M108 74L86 78M108 86L86 84" stroke="${d}" stroke-width="2.5" stroke-linecap="round"/>`,
};

// ---- Eye styles ----
const INK = "#2b2d42";
const EYES = {
  round: `
    <circle cx="44" cy="60" r="10.5" fill="#fff"/><circle cx="76" cy="60" r="10.5" fill="#fff"/>
    <circle cx="45" cy="61" r="5.8" fill="${INK}"/><circle cx="75" cy="61" r="5.8" fill="${INK}"/>
    <circle cx="47" cy="58.5" r="2.2" fill="#fff"/><circle cx="77" cy="58.5" r="2.2" fill="#fff"/>`,
  happy: `
    <path d="M34 63Q44 48 54 63" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M66 63Q76 48 86 63" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  sleepy: `
    <path d="M34 58Q44 69 54 58" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
    <path d="M66 58Q76 69 86 58" stroke="${INK}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`,
  star: `
    <text x="44" y="70" font-size="28" text-anchor="middle" fill="#FFC93C" stroke="#C98A00" stroke-width="1.2">★</text>
    <text x="76" y="70" font-size="28" text-anchor="middle" fill="#FFC93C" stroke="#C98A00" stroke-width="1.2">★</text>`,
  heart: `
    <text x="44" y="70" font-size="26" text-anchor="middle" fill="#FF4D6D">♥</text>
    <text x="76" y="70" font-size="26" text-anchor="middle" fill="#FF4D6D">♥</text>`,
};

// ---- Hats (sit on top of the head) ----
const HATS = {
  none: "",
  cap: `
    <path d="M30 42Q60 4 90 42Z" fill="#FF6B6B"/>
    <rect x="24" y="40" width="72" height="8" rx="4" fill="#D94848"/>
    <circle cx="60" cy="14" r="5" fill="#FFC93C"/>`,
  flower: `
    <g transform="translate(86 30)">
      <circle cx="0" cy="-9" r="7" fill="#FF8FB1"/><circle cx="9" cy="-3" r="7" fill="#FF8FB1"/>
      <circle cx="6" cy="8" r="7" fill="#FF8FB1"/><circle cx="-6" cy="8" r="7" fill="#FF8FB1"/>
      <circle cx="-9" cy="-3" r="7" fill="#FF8FB1"/><circle cx="0" cy="0" r="6" fill="#FFD23F"/>
    </g>`,
  party: `
    <path d="M60 -12L40 40H80Z" fill="#FFC93C"/>
    <path d="M52 14L70 14M47 28L74 28" stroke="#FF6B6B" stroke-width="5"/>
    <circle cx="60" cy="-12" r="6" fill="#FF6B6B"/>`,
  wizard: `
    <path d="M60 -22L34 42H86Z" fill="#7456D6"/>
    <ellipse cx="60" cy="42" rx="38" ry="8" fill="#5A3FB5"/>
    <text x="58" y="26" font-size="16" fill="#FFE066" text-anchor="middle">★</text>
    <text x="68" y="6" font-size="10" fill="#FFE066" text-anchor="middle">★</text>`,
  crown: `
    <path d="M32 42L36 12L50 28L60 8L70 28L84 12L88 42Z" fill="#FFC93C" stroke="#C98A00" stroke-width="2.5" stroke-linejoin="round"/>
    <circle cx="60" cy="30" r="4" fill="#FF6B6B"/><circle cx="42" cy="34" r="3" fill="#4D96FF"/><circle cx="78" cy="34" r="3" fill="#4CC768"/>`,
};

// ---- Accessories ----
const ACCESSORIES = {
  none: "",
  bow: `
    <path d="M60 106L42 96V116Z" fill="#FF6B6B"/><path d="M60 106L78 96V116Z" fill="#FF6B6B"/>
    <circle cx="60" cy="106" r="6" fill="#D94848"/>`,
  glasses: `
    <circle cx="44" cy="60" r="14" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="4"/>
    <circle cx="76" cy="60" r="14" fill="#fff" fill-opacity=".25" stroke="${INK}" stroke-width="4"/>
    <path d="M58 60H62" stroke="${INK}" stroke-width="4"/>`,
  scarf: `
    <path d="M26 98Q60 118 94 98L94 112Q60 132 26 112Z" fill="#FF6B6B"/>
    <path d="M40 106L40 126L52 126L52 110Z" fill="#D94848"/>
    <path d="M36 104L36 112M60 110L60 118M84 104L84 112" stroke="#fff" stroke-width="3" opacity=".6"/>`,
  headphones: `
    <path d="M20 62Q20 18 60 18Q100 18 100 62" stroke="${INK}" stroke-width="7" fill="none" stroke-linecap="round"/>
    <rect x="11" y="52" width="16" height="26" rx="8" fill="#FF6B6B"/>
    <rect x="93" y="52" width="16" height="26" rx="8" fill="#FF6B6B"/>`,
};

// ---- Put it all together: returns an <svg> string ----
function bondhuSVG(cfg) {
  const c = cfg.color;
  const d = shade(c, -0.22);
  const l = shade(c, 0.6);
  return `
  <svg class="bondhu" viewBox="0 -26 120 146" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${cfg.name || "bondhu"}">
    <ellipse cx="60" cy="114" rx="32" ry="18" fill="${c}"/>
    <ellipse cx="60" cy="118" rx="18" ry="12" fill="${l}"/>
    ${EARS[cfg.animal](c, d, l)}
    <circle cx="60" cy="66" r="41" fill="${c}"/>
    ${FACES[cfg.animal](c, d, l)}
    <circle cx="29" cy="78" r="6.5" fill="#FF9AA2" opacity=".6"/><circle cx="91" cy="78" r="6.5" fill="#FF9AA2" opacity=".6"/>
    ${EYES[cfg.eyes] || EYES.round}
    ${ACCESSORIES[cfg.accessory] || ""}
    ${HATS[cfg.hat] || ""}
  </svg>`;
}

// Draw a bondhu inside a given element
function drawBondhu(el, cfg) {
  el.innerHTML = bondhuSVG(cfg);
}

/* ------------------------------------------------------------------
   Customizer — the "dress up your bondhu" picker.
   Used on the sign-up page (free items only) and on the wardrobe
   page (items can be bought with coins).
     root     : element to fill
     cfg      : the bondhu being edited (we change it directly)
     options  : { shop: true|false, onChange: function }
------------------------------------------------------------------ */
function renderCustomizer(root, cfg, options) {
  const state = getState();
  const owned = state.owned;

  function chipHTML(category, item) {
    const isOwned = owned[category].includes(item.id);
    const selected = cfg[category] === item.id;
    const price = isOwned ? "" : `<small>🔒 ${bn(item.cost)}🪙</small>`;
    return `<button type="button" class="chip-item ${selected ? "selected" : ""} ${isOwned ? "" : "locked"}"
              data-cat="${category}" data-id="${item.id}">
              <span class="chip-icon">${item.icon}</span><b>${item.name}</b>${price}</button>`;
  }

  const animals = ANIMALS.map((a) => `
    <button type="button" class="animal-pick ${cfg.animal === a.id ? "selected" : ""}" data-animal="${a.id}">
      ${bondhuSVG({ ...cfg, animal: a.id, hat: "none", accessory: "none" })}<b>${a.name}</b>
    </button>`).join("");

  const swatches = COLORS.map((col) => `
    <button type="button" class="swatch ${cfg.color === col ? "selected" : ""}" data-color="${col}"
            style="background:${col}" aria-label="রং"></button>`).join("");

  const groups = Object.keys(ITEMS).map((cat) => `
    <div class="pick-group"><h3>${CATEGORY_TITLES[cat]}</h3>
      <div class="chip-row">${ITEMS[cat].map((item) => chipHTML(cat, item)).join("")}</div>
    </div>`).join("");

  root.innerHTML = `
    <div class="pick-group"><h3>🐾 প্রাণী</h3><div class="animal-row">${animals}</div></div>
    <div class="pick-group"><h3>🎨 রং</h3><div class="swatch-row">${swatches}</div></div>
    ${groups}`;

  // --- clicks ---
  root.querySelectorAll("[data-animal]").forEach((b) => b.addEventListener("click", () => {
    cfg.animal = b.dataset.animal; changed();
  }));
  root.querySelectorAll("[data-color]").forEach((b) => b.addEventListener("click", () => {
    cfg.color = b.dataset.color; changed();
  }));
  root.querySelectorAll(".chip-item").forEach((b) => b.addEventListener("click", () => {
    const cat = b.dataset.cat;
    const item = ITEMS[cat].find((i) => i.id === b.dataset.id);
    if (owned[cat].includes(item.id)) { cfg[cat] = item.id; changed(); return; }
    if (!options.shop) { toast("🔒 পড়ে কয়েন জিতলে এটা খুলবে!"); return; }
    buyItem(cat, item);
  }));

  function buyItem(cat, item) {
    const s = getState();
    if (s.coins < item.cost) {
      toast(`আরও ${bn(item.cost - s.coins)}🪙 লাগবে — আরেকটা গল্প পড়ো!`);
      return;
    }
    const newOwned = { ...s.owned, [cat]: [...s.owned[cat], item.id] };
    setState({ coins: s.coins - item.cost, owned: newOwned });
    cfg[cat] = item.id;
    toast(`🎉 ${item.name} খুলে গেছে!`);
    changed();
  }

  function changed() {
    if (options.onChange) options.onChange(cfg);
    renderCustomizer(root, cfg, options);   // redraw with the new selection
  }
}
