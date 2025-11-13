// Theme preference
(function initTheme() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const theme = stored || (prefersDark ? 'dark' : 'light');
  document.documentElement.setAttribute('data-theme', theme);
})();

// DOM ready
document.addEventListener('DOMContentLoaded', function () {
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.getElementById('nav-list');
  const yearEl = document.getElementById('year');
  const copyBtn = document.getElementById('copy-email');
  const emailLink = document.getElementById('email-link');
  const backToTop = document.querySelector('.back-to-top');
  const certificateButtons = document.querySelectorAll('.certificate-preview');
  const certificateModal = document.getElementById('certificate-modal');
  const modalImage = certificateModal ? certificateModal.querySelector('img') : null;
  const modalClose = certificateModal ? certificateModal.querySelector('.modal-close') : null;

  // Set year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      themeToggle.querySelector('.theme-icon').textContent = next === 'dark' ? '🌙' : '☀️';
    });
  }

  // Mobile nav toggle
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    navList.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href') || '';
      if (targetId.length > 1) {
        const el = document.querySelector(targetId);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, '', targetId);
        }
      }
    });
  });

  // Copy email
  if (copyBtn) {
    copyBtn.addEventListener('click', async function () {
      const email = copyBtn.getAttribute('data-email') || '';
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Copied!';
        setTimeout(function () {
          copyBtn.textContent = original;
        }, 1200);
      } catch (err) {
        // Fallback: select anchor text
        if (emailLink) {
          const range = document.createRange();
          range.selectNodeContents(emailLink);
          const sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        }
      }
    });
  }

  // Back to top
  if (backToTop) {
    backToTop.addEventListener('click', function (e) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Certificate modal
  if (certificateModal && modalImage) {
    let lastFocusedElement = null;

    const closeModal = function () {
      certificateModal.classList.remove('open');
      certificateModal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      if (modalImage.getAttribute('src')) {
        modalImage.setAttribute('src', '');
      }
      if (lastFocusedElement) {
        lastFocusedElement.focus();
        lastFocusedElement = null;
      }
    };

    certificateButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        const imageSrc = button.getAttribute('data-image');
        const label = button.getAttribute('data-label') || 'Certificate preview';
        if (!imageSrc) return;
        lastFocusedElement = document.activeElement;
        modalImage.setAttribute('src', imageSrc);
        modalImage.setAttribute('alt', label);
        certificateModal.classList.add('open');
        certificateModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        modalClose?.focus();
      });
    });

    modalClose?.addEventListener('click', closeModal);

    certificateModal.addEventListener('click', function (event) {
      if (event.target === certificateModal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && certificateModal.classList.contains('open')) {
        closeModal();
      }
    });
  }
});


