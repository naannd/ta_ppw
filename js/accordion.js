/* ============================================================
   accordion.js — halaman Tentang
   Accordion FAQ accessible (aria-expanded)
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const triggers = document.querySelectorAll('.kala-accordion-trigger');

  triggers.forEach(function (trigger) {
    trigger.addEventListener('click', function () {
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      const isOpen = trigger.getAttribute('aria-expanded') === 'true';

      // tutup semua item lain
      triggers.forEach(function (t) {
        t.setAttribute('aria-expanded', 'false');
        document.getElementById(t.getAttribute('aria-controls')).style.maxHeight = null;
      });

      if (!isOpen) {
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

});
