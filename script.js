const toggle = document.getElementById('theme-toggle');
const html = document.documentElement;

// Load saved preference
const saved = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', saved);
toggle.textContent = saved === 'dark' ? '☀︎' : '☾';

toggle.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  toggle.textContent = next === 'dark' ? '☀︎' : '☾';
  localStorage.setItem('theme', next);
});
