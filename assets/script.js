
// Lightbox
document.querySelectorAll('.screenshot-wrap').forEach(wrap => {
  wrap.addEventListener('click', () => {
    const src = wrap.querySelector('img').src;
    const lb = document.getElementById('lightbox');
    lb.querySelector('img').src = src;
    lb.classList.add('open');
  });
});
document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this || e.target.classList.contains('lightbox-close')) {
    this.classList.remove('open');
  }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') document.getElementById('lightbox').classList.remove('open');
});

// Hamburger
const ham = document.querySelector('.hamburger');
const sidebar = document.querySelector('.sidebar');
if (ham) ham.addEventListener('click', () => sidebar.classList.toggle('open'));
document.querySelector('.main').addEventListener('click', e => {
  if (sidebar.classList.contains('open') && !sidebar.contains(e.target)) {
    sidebar.classList.remove('open');
  }
});
