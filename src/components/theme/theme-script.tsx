const THEME_STORAGE_KEY = "reelroom-theme";

// Runs before hydration so <html data-theme> is correct on first paint (no flash).
const script = `
(function () {
  try {
    var saved = localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export { THEME_STORAGE_KEY };
