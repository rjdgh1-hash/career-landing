(function () {
  'use strict';

  // Footer year
  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  var navToggle = document.querySelector('.nav-toggle');
  var siteNav = document.querySelector('.site-nav');

  function closeNav() {
    if (!navToggle || !siteNav) return;
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', '메뉴 열기');
    siteNav.classList.remove('is-open');
  }

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
    });

    siteNav.addEventListener('click', function (e) {
      var target = e.target;
      if (target && target.tagName === 'A') closeNav();
    });

    // Close drawer when resizing into desktop layout
    var desktopMq = window.matchMedia('(min-width: 860px)');
    desktopMq.addEventListener('change', function (ev) {
      if (ev.matches) closeNav();
    });
  }

  // ===== Phone auto-hyphen (010-XXXX-XXXX, 02-XXXX-XXXX 등) =====
  function formatKoreanPhone(raw) {
    var d = String(raw || '').replace(/\D/g, '').slice(0, 11);
    if (!d) return '';
    if (d.charAt(0) === '0' && d.charAt(1) === '2') {
      // Seoul 02
      if (d.length <= 2) return d;
      if (d.length <= 5) return d.slice(0, 2) + '-' + d.slice(2);
      if (d.length <= 9) return d.slice(0, 2) + '-' + d.slice(2, 5) + '-' + d.slice(5);
      return d.slice(0, 2) + '-' + d.slice(2, 6) + '-' + d.slice(6, 10);
    }
    // Mobile / 070 / 0XX: 3-4-4
    if (d.length <= 3) return d;
    if (d.length <= 7) return d.slice(0, 3) + '-' + d.slice(3);
    return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
  }

  var phoneInput = document.getElementById('apply-phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function () {
      var caretEnd = phoneInput.selectionEnd === phoneInput.value.length;
      var formatted = formatKoreanPhone(phoneInput.value);
      if (formatted !== phoneInput.value) {
        phoneInput.value = formatted;
        if (caretEnd) {
          phoneInput.setSelectionRange(formatted.length, formatted.length);
        }
      }
    });
  }

  // ===== Apply form submit =====
  var applyForm = document.getElementById('applyForm');
  if (applyForm) {
    applyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Native HTML5 validation
      if (typeof applyForm.checkValidity === 'function' && !applyForm.checkValidity()) {
        if (typeof applyForm.reportValidity === 'function') applyForm.reportValidity();
        return;
      }
      window.alert('신청이 접수되었습니다. 24시간 안에 연락드립니다.');
      applyForm.reset();
    });
  }
})();
