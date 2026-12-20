const button = document.querySelector("#theme");
if (button) {
  const label = button.querySelector("span");
  const icon = button.querySelector("use");
  const iconSource = icon.getAttribute("href").split("#")[0];
  const root = document.documentElement;
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let override = null;
  try {
    const saved = localStorage.getItem("ravomio-theme");
    if (saved === "dark" || saved === "light") {
      override = saved;
    }
  } catch {}

  function isDark() {
    return override ? override === "dark" : system.matches;
  }

  function render() {
    const dark = isDark();
    root.dataset.theme = dark ? "dark" : "light";
    label.textContent = dark ? "Paper" : "Ink dark";
    icon.setAttribute("href", `${iconSource}#${dark ? "sun" : "moon"}`);
  }

  button.addEventListener("click", () => {
    const next = isDark() ? "light" : "dark";
    const systemTheme = system.matches ? "dark" : "light";
    override = next === systemTheme ? null : next;
    try {
      if (override) {
        localStorage.setItem("ravomio-theme", override);
      } else {
        localStorage.removeItem("ravomio-theme");
      }
    } catch {}
    render();
  });

  system.addEventListener("change", () => {
    override = null;
    try {
      localStorage.removeItem("ravomio-theme");
    } catch {}
    render();
  });

  render();
  button.hidden = false;
}
