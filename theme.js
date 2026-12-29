// Runs before the first paint: the saved theme, or the system's one.
(() => {
  let saved = null;
  try { saved = localStorage.getItem("wingman-site-theme"); } catch { /* storage blocked */ }
  const system = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = saved === "light" || saved === "dark" ? saved : system;
})();
