const sidebar = document.querySelector('.sidebar');
const sidebarToggle = document.querySelector('.btns-toggle');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-icon');

const savedTheme = localStorage.getItem('theme');
const systemPrefersDark = window.matchMedia('(prefers-color-scheme:dark)').matches;

const shouldUseDark =
  savedTheme === "dark" || (!savedTheme && systemPrefersDark);

// apply theme on load
document.body.classList.toggle('dark-theme', shouldUseDark);

// 🔁 icon update function
const updateThemeIcon = () => {
  const isDark = document.body.classList.contains('dark-theme');

  themeIcon.textContent = isDark ? "light_mode" : "dark_mode";
};

// sidebar toggle
sidebarToggle.addEventListener('click', () => {
  sidebar.classList.toggle('collapsed');
});

// theme toggle
themeToggle.addEventListener('click', () => {
  const isDark = document.body.classList.toggle('dark-theme');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
});

// desktop view
if (window.innerWidth > 768) {
  sidebar.classList.remove("collapsed");
}

// initial icon set
updateThemeIcon();
