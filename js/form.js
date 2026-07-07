/* ============================================================
   form.js — halaman Kontak / Booking
   Validasi form custom tanpa reload (preventDefault)
============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  const form = document.getElementById('bookingForm');
  if (!form) return;

  const statusBox = document.getElementById('formStatus');

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const wrapper = field.closest('.field');
    const errorEl = wrapper.querySelector('.error-msg');
    if (message) {
      wrapper.classList.add('invalid');
      errorEl.textContent = message;
    } else {
      wrapper.classList.remove('invalid');
      errorEl.textContent = '';
    }
  }

  function validate() {
    let valid = true;

    const nama = document.getElementById('nama').value.trim();
    if (nama.length < 3) {
      setError('nama', 'Nama minimal 3 karakter.');
      valid = false;
    } else {
      setError('nama', '');
    }

    const email = document.getElementById('email').value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      setError('email', 'Masukkan format email yang benar.');
      valid = false;
    } else {
      setError('email', '');
    }

    const telepon = document.getElementById('telepon').value.trim();
    const phonePattern = /^[0-9+\s-]{9,15}$/;
    if (!phonePattern.test(telepon)) {
      setError('telepon', 'Nomor telepon 9–15 digit, boleh +.');
      valid = false;
    } else {
      setError('telepon', '');
    }

    const destinasi = document.getElementById('destinasi').value;
    if (!destinasi) {
      setError('destinasi', 'Pilih destinasi yang ingin dikunjungi.');
      valid = false;
    } else {
      setError('destinasi', '');
    }

    const tanggal = document.getElementById('tanggal').value;
    if (!tanggal) {
      setError('tanggal', 'Pilih tanggal keberangkatan.');
      valid = false;
    } else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const chosen = new Date(tanggal);
      if (chosen < today) {
        setError('tanggal', 'Tanggal tidak boleh sebelum hari ini.');
        valid = false;
      } else {
        setError('tanggal', '');
      }
    }

    const pesan = document.getElementById('pesan').value.trim();
    if (pesan.length < 10) {
      setError('pesan', 'Ceritakan rencana Anda, minimal 10 karakter.');
      valid = false;
    } else {
      setError('pesan', '');
    }

    return valid;
  }

  // validasi real-time saat user keluar dari field
  ['nama', 'email', 'telepon', 'destinasi', 'tanggal', 'pesan'].forEach(function (id) {
    const el = document.getElementById(id);
    el.addEventListener('blur', validate);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (validate()) {
      statusBox.textContent = 'Terima kasih! Permintaan booking Anda telah kami terima. Tim KalaDiBali akan menghubungi Anda dalam 1×24 jam.';
      statusBox.classList.add('show');
      form.reset();
      setTimeout(function () {
        statusBox.classList.remove('show');
      }, 6000);
    } else {
      statusBox.classList.remove('show');
      const firstInvalid = form.querySelector('.field.invalid input, .field.invalid select, .field.invalid textarea');
      if (firstInvalid) firstInvalid.focus();
    }
  });

});
