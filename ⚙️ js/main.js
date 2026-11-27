/* =====================================================
   AURUM AUTO SPA — Main JS
   ===================================================== */
(() => {
  'use strict';

  /* ===== HELPERS ===== */
  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  /* ===== MOBILE MENU ===== */
  const burger    = $('#burger');
  const mobileNav = $('#mobileNav');

  function openMenu() {
    burger.classList.add('active');
    mobileNav.classList.add('open');
    document.body.classList.add('no-scroll');
  }
  function closeMenu() {
    burger.classList.remove('active');
    mobileNav.classList.remove('open');
    if (!modalOverlay.classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  burger?.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMenu() : openMenu();
  });

  $$('[data-close-menu]').forEach(el => el.addEventListener('click', closeMenu));

  /* ===== MODAL ===== */
  const modalOverlay = $('#modalOverlay');
  const bookingForm  = $('#bookingForm');

  function openModal() {
    modalOverlay.classList.add('open');
    document.body.classList.add('no-scroll');
  }
  function closeModal() {
    modalOverlay.classList.remove('open');
    if (!mobileNav.classList.contains('open')) {
      document.body.classList.remove('no-scroll');
    }
  }

  $$('[data-open-modal]').forEach(btn => btn.addEventListener('click', openModal));
  $$('[data-close-modal]').forEach(btn => btn.addEventListener('click', closeModal));

  modalOverlay?.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModal();
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#name').value.trim();
    alert(`Спасибо, ${name || 'друг'}! Ваша заявка принята. Мы перезвоним в ближайшее время для подтверждения.`);
    e.target.reset();
    closeModal();
  });

  /* ===== CALCULATOR ===== */
  const calcTypes    = $$('.calc-type');
  const calcServices = $$('.calc-service');
  const calcSumEl    = $('#calcSum');
  const calcNoteEl   = $('#calcNote');

  let currentCoef = 1;
  let currentTypeName = 'Седан';

  function selectType(btn) {
    calcTypes.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentCoef = parseFloat(btn.dataset.coef);
    currentTypeName = btn.dataset.name;
    recalc();
  }

  function recalc() {
    let sum = 0;
    const names = [];
    calcServices.forEach(label => {
      const input = label.querySelector('input');
      const price = parseInt(label.dataset.price, 10) || 0;
      label.classList.toggle('checked', input.checked);
      if (input.checked) {
        sum += price;
        names.push(label.querySelector('.s-name').textContent);
      }
    });

    const total = Math.round(sum * currentCoef);
    calcSumEl.textContent = total.toLocaleString('ru-RU');

    const parts = [];
    if (names.length) {
      parts.push(names.slice(0, 2).join(', ') + (names.length > 2 ? ' и др.' : ''));
    } else {
      parts.push('Услуги не выбраны');
    }
    parts.push(currentTypeName);
    calcNoteEl.textContent = parts.join(' · ');
  }

  calcTypes.forEach(btn => btn.addEventListener('click', () => selectType(btn)));
  calcServices.forEach(label => {
    // Нативный клик по <label> уже переключает <input>, слушаем именно change
    label.querySelector('input').addEventListener('change', recalc);
  });

  if (calcSumEl) recalc(); // инициализация

  /* ===== BEFORE / AFTER ===== */
  const baRange   = $('#baRange');
  const baAfter   = $('#baAfter');
  const baHandle  = $('#baHandle');

  function updateBA(value) {
    const v = Math.max(0, Math.min(100, parseInt(value, 10)));
    baAfter.style.clipPath = `inset(0 0 0 ${v}%)`;
    baHandle.style.left    = `${v}%`;
  }

  baRange?.addEventListener('input', (e) => updateBA(e.target.value));

  /* ===== HEADER SCROLL ===== */
  const header = $('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  }, { passive: true });

  /* ===== SMOOTH ANCHOR WITH HEADER OFFSET ===== */
  $$('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (!id || id === '#' || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const y = target.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });

})();
