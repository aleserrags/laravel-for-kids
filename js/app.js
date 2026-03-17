/* ===================================================
   LARAVEL PARA INICIANTES — JavaScript
   =================================================== */

(function () {
  'use strict';

  // ── Elementos ────────────────────────────────────
  const progressBar = document.getElementById('progress-bar');
  const backToTop   = document.getElementById('back-to-top');
  const menuBtn     = document.getElementById('menu-btn');
  const sidebar     = document.getElementById('sidebar');
  const overlay     = document.getElementById('overlay');
  const navItems    = document.querySelectorAll('.nav-item[data-target]');
  const sections    = Array.from(document.querySelectorAll('.section[id]'));

  // ── Progress Bar ─────────────────────────────────
  function updateProgress() {
    const scrollTop  = window.scrollY;
    const docHeight  = document.documentElement.scrollHeight - window.innerHeight;
    const pct        = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct.toFixed(1) + '%';
  }

  // ── Back to Top visibility ────────────────────────
  function updateBackToTop() {
    if (window.scrollY > 320) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  // ── Active nav item ───────────────────────────────
  function updateActiveNav() {
    let current = '';
    const offset = 120;

    sections.forEach(function (section) {
      if (window.scrollY >= section.offsetTop - offset) {
        current = section.id;
      }
    });

    navItems.forEach(function (item) {
      if (item.dataset.target === current) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });
  }

  // ── Smooth scroll from nav ────────────────────────
  navItems.forEach(function (item) {
    item.addEventListener('click', function () {
      const targetId = item.dataset.target;
      const target   = document.getElementById(targetId);

      if (target) {
        const y = target.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }

      // Fecha o menu mobile
      closeSidebar();
    });
  });

  // ── Scroll event ──────────────────────────────────
  window.addEventListener('scroll', function () {
    updateProgress();
    updateBackToTop();
    updateActiveNav();
  }, { passive: true });

  // ── Back to top ───────────────────────────────────
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // ── Mobile sidebar ────────────────────────────────
  function openSidebar() {
    sidebar.classList.add('open');
    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeSidebar() {
    sidebar.classList.remove('open');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (sidebar.classList.contains('open')) {
        closeSidebar();
      } else {
        openSidebar();
      }
    });
  }

  overlay.addEventListener('click', closeSidebar);

  // Fecha o sidebar ao pressionar Escape
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeSidebar();
  });

  // ── Copy code blocks ──────────────────────────────
  document.querySelectorAll('.code-block').forEach(function (block) {
    const header = block.querySelector('.code-header');
    if (!header) return;

    const copyBtn = document.createElement('button');
    copyBtn.textContent = 'Copiar';
    copyBtn.style.cssText = [
      'background: rgba(255,255,255,0.08)',
      'color: rgba(255,255,255,0.6)',
      'border: 1px solid rgba(255,255,255,0.12)',
      'padding: 3px 10px',
      'border-radius: 5px',
      'font-size: 12px',
      'cursor: pointer',
      'transition: all 0.2s',
      'font-family: inherit',
    ].join(';');

    copyBtn.addEventListener('mouseenter', function () {
      copyBtn.style.background = 'rgba(255,255,255,0.15)';
      copyBtn.style.color = '#fff';
    });
    copyBtn.addEventListener('mouseleave', function () {
      copyBtn.style.background = 'rgba(255,255,255,0.08)';
      copyBtn.style.color = 'rgba(255,255,255,0.6)';
    });

    copyBtn.addEventListener('click', function () {
      const codeEl = block.querySelector('code');
      if (!codeEl) return;

      navigator.clipboard.writeText(codeEl.innerText).then(function () {
        copyBtn.textContent = '✓ Copiado!';
        copyBtn.style.color = '#4ade80';
        copyBtn.style.borderColor = '#4ade80';
        setTimeout(function () {
          copyBtn.textContent = 'Copiar';
          copyBtn.style.color = 'rgba(255,255,255,0.6)';
          copyBtn.style.borderColor = 'rgba(255,255,255,0.12)';
        }, 2000);
      }).catch(function () {
        copyBtn.textContent = 'Erro';
        setTimeout(function () { copyBtn.textContent = 'Copiar'; }, 2000);
      });
    });

    header.appendChild(copyBtn);
  });

  // ── Animate sections on scroll (Intersection Observer) ──
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.style.opacity  = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target); // Anima só uma vez
      }
    });
  }, { threshold: 0.06 });

  // Inicializa com cards e seções ligeiramente invisíveis para animar
  document.querySelectorAll('.card, .mvc-card, .pros-card, .cons-card, .lc-content').forEach(function (el) {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(18px)';
    el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
    observer.observe(el);
  });

  // ── Inicialização ─────────────────────────────────
  updateProgress();
  updateBackToTop();
  updateActiveNav();

})();
