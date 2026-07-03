// Project Pulse — theme (dark/light) handling for the Blazor demo.
// Mirrors the static theme: persists the choice in localStorage["pp-theme"]
// and toggles the `dark` class on <html>. Exposed on window.ppTheme for
// Blazor JS interop.
(function () {
  function isDark() {
    return document.documentElement.classList.contains("dark");
  }

  window.ppTheme = {
    apply: function () {
      var stored = localStorage.getItem("pp-theme");
      var dark = stored
        ? stored === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;
      document.documentElement.classList.toggle("dark", dark);
      return dark;
    },
    toggle: function () {
      var dark = !isDark();
      document.documentElement.classList.toggle("dark", dark);
      localStorage.setItem("pp-theme", dark ? "dark" : "light");
      return dark;
    },
    current: isDark,
  };
})();
