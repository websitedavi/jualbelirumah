const modeButtons = document.querySelectorAll('.search-tab');
const filterButtons = document.querySelectorAll('.filter-pill');
const cards = [...document.querySelectorAll('.property-card')];
const searchForm = document.getElementById('searchForm');
const locationInput = document.getElementById('locationInput');
const typeSelect = document.getElementById('typeSelect');
const priceSelect = document.getElementById('priceSelect');
const resultCount = document.getElementById('resultCount');
const emptyState = document.getElementById('emptyState');
const toast = document.getElementById('toast');
let activeMode = 'Semua';
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}
function applyFilters() {
  const location = locationInput.value.trim().toLowerCase();
  const type = typeSelect.value;
  const range = priceSelect.value ? priceSelect.value.split('-').map(Number) : null;
  let visible = 0;
  cards.forEach(card => {
    const statusMatch = activeMode === 'Semua' || card.dataset.status === activeMode;
    const locationMatch = !location || card.dataset.city.toLowerCase().includes(location) || card.querySelector('h3').textContent.toLowerCase().includes(location);
    const typeMatch = !type || card.dataset.type === type;
    const price = Number(card.dataset.price);
    const priceMatch = !range || (price >= range[0] && price <= range[1]);
    const match = statusMatch && locationMatch && typeMatch && priceMatch;
    card.hidden = !match;
    if (match) visible++;
  });
  resultCount.textContent = `Menampilkan ${visible} properti`;
  emptyState.hidden = visible !== 0;
}
function setMode(mode) {
  activeMode = mode;
  modeButtons.forEach(button => {
    const selected = (mode === 'Dijual' || mode === 'Disewa') && button.dataset.mode === mode;
    button.classList.toggle('selected', selected);
    button.setAttribute('aria-selected', String(selected));
  });
  filterButtons.forEach(button => button.classList.toggle('active', button.dataset.filter === mode || (mode === 'Semua' && button.dataset.filter === 'Semua')));
  applyFilters();
}
modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.mode)));
filterButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.filter)));
searchForm.addEventListener('submit', event => { event.preventDefault(); applyFilters(); document.getElementById('properti').scrollIntoView({behavior:'smooth'}); });
document.querySelectorAll('[data-location]').forEach(button => button.addEventListener('click', () => { locationInput.value = button.dataset.location; applyFilters(); document.getElementById('properti').scrollIntoView({behavior:'smooth'}); }));
document.querySelectorAll('[data-filter-link]').forEach(link => link.addEventListener('click', () => setMode(link.dataset.filterLink === 'Sewa' ? 'Disewa' : 'Dijual')));
document.querySelectorAll('.favorite').forEach(button => button.addEventListener('click', () => {
  const saved = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? '♥' : '♡';
  showToast(saved ? 'Properti disimpan ke favorit.' : 'Properti dihapus dari favorit.');
}));
document.getElementById('showAll').addEventListener('click', () => {
  activeMode = 'Semua'; locationInput.value = ''; typeSelect.value = ''; priceSelect.value = '';
  setMode('Semua'); showToast('Semua properti ditampilkan.');
});
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle.addEventListener('click', () => {
  const open = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
mainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { mainNav.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); }));
applyFilters();

// Light/dark theme with remembered visitor preference.
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const themeLabel = themeToggle.querySelector('.theme-label');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  themeIcon.textContent = dark ? '☀' : '☾';
  themeLabel.textContent = dark ? 'Terang' : 'Gelap';
  themeToggle.setAttribute('aria-pressed', String(dark));
  themeToggle.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
  themeToggle.title = dark ? 'Ganti ke tema terang' : 'Ganti ke tema gelap';
}
let savedTheme = 'light';
try { savedTheme = localStorage.getItem('jualbelirumah-theme') || 'light'; } catch (error) {}
applyTheme(savedTheme);
themeToggle.addEventListener('click', () => {
  const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try { localStorage.setItem('jualbelirumah-theme', nextTheme); } catch (error) {}
});
