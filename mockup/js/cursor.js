/* ------------------------------------------------------------------
   cursor.js — an animated, child-friendly mouse cursor.

   A browser cannot animate its normal cursor, so we hide it and draw
   our own little pencil that follows the mouse:
     • over something clickable it turns into a wiggling smiley star
     • when you press, it squishes and a ring + sparkles pop out
   Mouse only: touch screens keep their normal behaviour.
------------------------------------------------------------------ */

(function () {
  // Only for devices with a real mouse
  if (!matchMedia("(pointer: fine)").matches) return;

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;   // fewer animations if asked

  // Things that can be clicked
  const CLICKABLE = "a, button:not(:disabled), [role='button'], select, .chip, .swatch, .animal-pick, .chip-item, .pad, .rw, .mic, .role-tab, .pill-link";
  const TEXT_FIELDS = "input, textarea";

  const PENCIL = `<svg viewBox="0 0 32 32" width="32" height="32"><g transform="translate(3 3) rotate(45)" stroke="#2b2d42" stroke-width="1.3" stroke-linejoin="round">
    <polygon points="0,0 8,-4 8,4" fill="#F5D0A0"/><polygon points="0,0 3,-1.5 3,1.5" fill="#2b2d42"/>
    <rect x="8" y="-4" width="14" height="8" fill="#FFC93C"/><rect x="14" y="-4" width="2.5" height="8" fill="#FF9F1C" stroke="none"/>
    <rect x="22" y="-4" width="3" height="8" fill="#C0C7D1"/><rect x="25" y="-4" width="5" height="8" rx="2" fill="#FF8FB1"/></g></svg>`;

  const STAR = `<svg viewBox="0 0 32 32" width="34" height="34"><polygon points="16,3 19.23,11.55 28.36,11.98 21.23,17.7 23.64,26.52 16,21.5 8.36,26.52 10.77,17.7 3.64,11.98 12.77,11.55"
    fill="#FFC93C" stroke="#2b2d42" stroke-width="1.8" stroke-linejoin="round"/>
    <circle cx="13" cy="15" r="1.4" fill="#2b2d42"/><circle cx="19" cy="15" r="1.4" fill="#2b2d42"/>
    <path d="M13 18.5Q16 21.5 19 18.5" stroke="#2b2d42" stroke-width="1.4" fill="none" stroke-linecap="round"/></svg>`;

  // Build the cursor element
  const cursor = document.createElement("div");
  cursor.className = "cursor";
  cursor.innerHTML = `<div class="cursor-inner"><span class="cursor-pencil">${PENCIL}</span><span class="cursor-star">${STAR}</span></div>`;
  document.body.appendChild(cursor);
  document.documentElement.classList.add("fancy-cursor");     // hides the normal cursor (see CSS)

  // ---- Follow the mouse + react to what is under it ----
  document.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursor.classList.add("visible");

    const overText = e.target.closest(TEXT_FIELDS);
    const overClickable = !overText && e.target.closest(CLICKABLE);
    cursor.classList.toggle("hidden", !!overText);              // let the normal text cursor show in fields
    cursor.classList.toggle("hover", !!overClickable);
  });

  document.addEventListener("mouseleave", () => cursor.classList.remove("visible"));
  document.addEventListener("mouseenter", () => cursor.classList.add("visible"));

  // ---- Press: squish the cursor ----
  document.addEventListener("mousedown", () => cursor.classList.add("down"));
  document.addEventListener("mouseup", () => cursor.classList.remove("down"));

  // ---- Click: ring + sparkles ----
  document.addEventListener("click", (e) => {
    if (calm) return;
    popRing(e.clientX, e.clientY);
    sparkles(e.clientX, e.clientY, e.target.closest(CLICKABLE) ? 9 : 5);
  });

  function popRing(x, y) {
    const ring = document.createElement("div");
    ring.className = "click-ring";
    ring.style.left = x + "px";
    ring.style.top = y + "px";
    document.body.appendChild(ring);
    setTimeout(() => ring.remove(), 600);
  }

  function sparkles(x, y, count) {
    const bits = ["✨", "⭐", "🌟", "💛", "🌸"];
    for (let i = 0; i < count; i++) {
      const bit = document.createElement("span");
      bit.className = "click-spark";
      bit.textContent = bits[i % bits.length];
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const distance = 34 + Math.random() * 30;
      bit.style.left = x + "px";
      bit.style.top = y + "px";
      bit.style.setProperty("--dx", Math.cos(angle) * distance + "px");
      bit.style.setProperty("--dy", Math.sin(angle) * distance + "px");
      bit.style.fontSize = 12 + Math.random() * 8 + "px";
      document.body.appendChild(bit);
      setTimeout(() => bit.remove(), 700);
    }
  }
})();
