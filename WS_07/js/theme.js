/* =============================================================
   THEME.JS – chooses light or dark mode BEFORE the page is drawn
   -------------------------------------------------------------
   This small file is loaded in the <head>, so the right colours
   are used immediately and the page does not "flash" white.
   1. If the visitor has chosen a theme before, it was saved in
      localStorage (the browser's small memory for this website).
   2. Otherwise we follow the operating system's setting
      (prefers-color-scheme).
   The CSS reacts to the data-theme attribute on <html>.
   ============================================================= */
(function () {
  var saved = localStorage.getItem("theme");
  var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  var theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();
