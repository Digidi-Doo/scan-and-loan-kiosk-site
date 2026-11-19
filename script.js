(function () {
  const saved = localStorage.getItem("lang") || "fi";
  document.body.classList.add("lang-" + saved);

  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.textContent = saved === "fi" ? "EN" : "FI";
    btn.addEventListener("click", () => {
      const next = document.body.classList.contains("lang-fi") ? "en" : "fi";
      document.body.classList.remove("lang-fi", "lang-en");
      document.body.classList.add("lang-" + next);
      localStorage.setItem("lang", next);
      btn.textContent = next === "fi" ? "EN" : "FI";
    });
  }
})();