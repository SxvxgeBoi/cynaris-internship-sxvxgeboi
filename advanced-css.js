// Theme switching is the only JavaScript interaction on this page.
// CSS custom properties do the visual work; this script only changes the theme attribute.
const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const themeLabel = document.querySelector("#theme-label");
const savedTheme = localStorage.getItem("advanced-css-theme");

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  root.dataset.theme = theme;
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", `Switch to ${isDark ? "light" : "dark"} theme`);
  themeLabel.textContent = isDark ? "Light mode" : "Dark mode";
  themeToggle.querySelector(".theme-toggle__icon").textContent = isDark ? "☼" : "☾";
};

if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  localStorage.setItem("advanced-css-theme", nextTheme);
});
