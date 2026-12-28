function flipTheme() {
  const root = document.documentElement;
  const current = root.dataset.theme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  const next = current === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

export function ThemeButton() {
  return (
    <button className="theme" onClick={flipTheme}>
      <span className="to-dark">Dark</span>
      <span className="to-light">Light</span>
    </button>
  );
}
