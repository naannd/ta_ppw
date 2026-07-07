/* ============================================================
   testimonial.js — halaman Home
   Slider testimoni otomatis + navigasi dot
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const slides = document.querySelectorAll('.testi-slide');
  const dots = document.querySelectorAll('.testi-dot');
  if (!slides.length) return;

  let activeIndex = 0;
  let autoTimer;

  function showSlide(index) {
    slides.forEach(function (s, i) { s.classList.toggle('active', i === index); });
    dots.forEach(function (d, i) { d.classList.toggle('active', i === index); });
    activeIndex = index;
  }

  function nextSlide() {
    showSlide((activeIndex + 1) % slides.length);
  }

  function startAuto() {
    autoTimer = setInterval(nextSlide, 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () {
      showSlide(i);
      resetAuto();
    });
  });

  showSlide(0);
  startAuto();

});
