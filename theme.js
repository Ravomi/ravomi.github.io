const button = document.querySelector("#theme");
if (button) {
  const label = button.querySelector("span");
  const icon = button.querySelector("use");
  const iconSource = icon.getAttribute("href").split("#")[0];
  const root = document.documentElement;
  let stored = null;
  try {
    stored = localStorage.getItem("ravomio-theme");
  } catch {}
  let theme = stored === "dark" ? "dark" : "light";

  function render() {
    const dark = theme === "dark";
    root.dataset.theme = dark ? "dark" : "light";
    label.textContent = dark ? "Paper" : "Ink dark";
    icon.setAttribute("href", `${iconSource}#${dark ? "sun" : "moon"}`);
  }

  button.addEventListener("click", () => {
    theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("ravomio-theme", theme);
    } catch {}
    render();
  });

  render();
  button.hidden = false;
}
