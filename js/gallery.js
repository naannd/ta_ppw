/* ============================================================
   gallery.js — halaman Destinasi
   Filter kategori destinasi + lightbox gambar
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- FILTER KATEGORI ---------- */
  const pills = document.querySelectorAll('.filter-pill');
  const cards = document.querySelectorAll('[data-category]');

  pills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      pills.forEach(function (p) { p.classList.remove('active'); });
      pill.classList.add('active');

      const filter = pill.getAttribute('data-filter');

      cards.forEach(function (card) {
        const cat = card.getAttribute('data-category');
        const show = (filter === 'semua' || filter === cat);
        card.style.display = show ? '' : 'none';
        if (show) {
          card.style.animation = 'none';
          requestAnimationFrame(function () {
            card.style.animation = 'fadeIn .45s ease';
          });
        }
      });
    });
  });

  /* ---------- LIGHTBOX ---------- */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = lightbox ? lightbox.querySelector('img') : null;
  const closeBtn = lightbox ? lightbox.querySelector('.lightbox-close') : null;

  document.querySelectorAll('[data-lightbox]').forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', function () {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = img.getAttribute('src');
      lightboxImg.alt = img.getAttribute('alt') || '';
      lightbox.classList.add('open');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      lightbox.classList.remove('open');
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') lightbox.classList.remove('open');
    });
  }

});
