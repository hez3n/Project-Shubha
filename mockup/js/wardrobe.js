/* wardrobe.js — dress up the bondhu; locked items can be bought with coins. */

if (requireRole("student")) {
  renderStudentShell("wardrobe");
  setupChat();

  const cfg = { ...getState().bondhu };        // a copy we can change freely

  function refresh() {
    drawBondhu(document.getElementById("preview"), cfg);
    document.getElementById("wCoins").textContent = bn(getState().coins);
    document.getElementById("coinCount").textContent = bn(getState().coins);   // top bar
  }

  document.getElementById("bName").value = cfg.name;
  document.getElementById("bName").addEventListener("input", (e) => (cfg.name = e.target.value));

  renderCustomizer(document.getElementById("customizer"), cfg, { shop: true, onChange: refresh });
  refresh();

  document.getElementById("saveBtn").addEventListener("click", () => {
    setState({ bondhu: { ...cfg, name: cfg.name.trim() || "বন্ধু" } });
    toast("✅ বন্ধুর নতুন সাজ সেভ হয়েছে!");
    confetti();
  });
}
