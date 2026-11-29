const propertyPhotos = [
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1500&q=90',
  'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1500&q=90',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1500&q=90',
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1500&q=90',
  'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1500&q=90'
];
let currentPhoto = 0;
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCounter = document.getElementById('lightboxCounter');
const mainPhoto = document.getElementById('mainPhoto');
const photoCount = document.getElementById('photoCount');
const toastEl = document.getElementById('toast');
let detailToastTimer;
function detailToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(detailToastTimer);
  detailToastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
}
function showPhoto(index) {
  currentPhoto = (index + propertyPhotos.length) % propertyPhotos.length;
  mainPhoto.src = propertyPhotos[currentPhoto];
  photoCount.textContent = `${currentPhoto + 1} / ${propertyPhotos.length}`;
  lightboxImage.src = propertyPhotos[currentPhoto];
  lightboxCounter.textContent = `${currentPhoto + 1} / ${propertyPhotos.length}`;
}
function openLightbox(index) {
  showPhoto(index);
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.querySelectorAll('.gallery [data-image]').forEach(button => button.addEventListener('click', () => openLightbox(Number(button.dataset.image))));
document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
document.getElementById('photoPrev').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.getElementById('photoNext').addEventListener('click', () => showPhoto(currentPhoto + 1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
document.addEventListener('keydown', event => {
  if (!lightbox.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') showPhoto(currentPhoto - 1);
  if (event.key === 'ArrowRight') showPhoto(currentPhoto + 1);
});
document.getElementById('saveButton').addEventListener('click', event => {
  const button = event.currentTarget;
  const saved = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(saved));
  button.textContent = saved ? '♥' : '♡';
  detailToast(saved ? 'Properti disimpan ke favorit.' : 'Properti dihapus dari favorit.');
});
document.getElementById('shareButton').addEventListener('click', async () => {
  const shareData = {title: 'Rumah Modern Cilandak — jualbelirumah.org', text: 'Lihat properti ini di jualbelirumah.org', url: window.location.href};
  try {
    if (navigator.share) await navigator.share(shareData);
    else if (navigator.clipboard) { await navigator.clipboard.writeText(window.location.href); detailToast('Tautan properti berhasil disalin.'); }
    else detailToast('Salin alamat halaman ini untuk membagikan properti.');
  } catch (error) { if (error.name !== 'AbortError') detailToast('Belum dapat membagikan tautan.'); }
});
document.getElementById('readMore').addEventListener('click', () => {
  const paragraphs = document.querySelectorAll('.description-text');
  const expanded = document.getElementById('readMore').dataset.expanded === 'true';
  paragraphs.forEach((p, i) => { if (i > 0) p.classList.toggle('visible', !expanded); });
  // The current description has two paragraphs; update button state without hiding essential text.
  document.getElementById('readMore').dataset.expanded = String(!expanded);
  document.getElementById('readMore').innerHTML = expanded ? 'Baca selengkapnya <span>⌄</span>' : 'Tampilkan lebih sedikit <span>⌃</span>';
});
document.getElementById('askButton').addEventListener('click', () => {
  const message = encodeURIComponent('Halo Raka, saya ingin bertanya lebih lanjut mengenai Rumah Modern Cilandak di jualbelirumah.org. Apakah saya bisa mendapatkan informasi tambahan dan jadwal kunjungan?');
  window.open(`https://wa.me/6281234567890?text=${message}`, '_blank', 'noopener,noreferrer');
});
// Shared theme preference with homepage.
const detailThemeToggle = document.getElementById('themeToggle');
const detailThemeIcon = detailThemeToggle.querySelector('.theme-icon');
const detailThemeLabel = detailThemeToggle.querySelector('.theme-label');
function applyDetailTheme(theme) {
  document.documentElement.dataset.theme = theme;
  const dark = theme === 'dark';
  detailThemeIcon.textContent = dark ? '☀' : '☾';
  detailThemeLabel.textContent = dark ? 'Terang' : 'Gelap';
  detailThemeToggle.setAttribute('aria-pressed', String(dark));
  detailThemeToggle.setAttribute('aria-label', dark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
}
let preferredTheme = 'light';
try { preferredTheme = localStorage.getItem('jualbelirumah-theme') || 'light'; } catch (error) {}
applyDetailTheme(preferredTheme);
detailThemeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyDetailTheme(next);
  try { localStorage.setItem('jualbelirumah-theme', next); } catch (error) {}
});
const detailMenuToggle = document.getElementById('menuToggle');
const detailMainNav = document.getElementById('mainNav');
detailMenuToggle.addEventListener('click', () => {
  const open = detailMainNav.classList.toggle('open');
  detailMenuToggle.setAttribute('aria-expanded', String(open));
});
detailMainNav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  detailMainNav.classList.remove('open');
  detailMenuToggle.setAttribute('aria-expanded', 'false');
}));
