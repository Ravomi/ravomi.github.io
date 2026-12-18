const button = document.querySelector("#theme");
const label = button.querySelector("span");
const icon = button.querySelector("use");
const iconSource = icon.getAttribute("href").split("#")[0];
const root = document.documentElement;
const system = matchMedia("(prefers-color-scheme: dark)");
let theme;
try {
  theme = localStorage.getItem("ravomio-theme");
} catch {}
function render() {
  const dark = theme ? theme === "dark" : system.matches;
  root.dataset.theme = dark ? "dark" : "light";
  label.textContent = dark ? "Light mode" : "Dark mode";
  icon.setAttribute("href", `${iconSource}#${dark ? "sun" : "moon"}`);
}
button.addEventListener("click", () => {
  theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("ravomio-theme", theme);
  } catch {}
  render();
});
system.addEventListener("change", render);
render();
button.hidden = false;
