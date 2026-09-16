// Apply the saved theme before first paint to avoid a flash of the wrong
// theme. Mirrors the resolution logic in src/hooks/use-theme.tsx: an
// explicit "light"/"dark" wins, otherwise follow the OS preference.
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var dark = stored
      ? stored === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
