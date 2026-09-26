const themeToggle = document.getElementById('themeToggle');
const year = document.getElementById('year');

const savedTheme = localStorage.getItem('resume-theme');
if (savedTheme === 'light') document.body.classList.add('light');

function updateThemeButton() {
  const isLight = document.body.classList.contains('light');
  themeToggle.textContent = isLight ? '☾' : '◐';
  themeToggle.setAttribute('aria-label', isLight ? 'فعال کردن تم تیره' : 'فعال کردن تم روشن');
}

updateThemeButton();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light');
  localStorage.setItem('resume-theme', document.body.classList.contains('light') ? 'light' : 'dark');
  updateThemeButton();
});

year.textContent = new Date().getFullYear();
