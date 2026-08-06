/**
 * Remédios da Natureza — Scripts da Página de Vendas
 */

document.addEventListener('DOMContentLoaded', () => {
  // URL de checkout da Kiwify
  const CHECKOUT_URL = 'https://pay.kiwify.com.br/0UiUXpE';

  // Configura todos os botões de compra para a URL de checkout
  const checkoutButtons = document.querySelectorAll('.js-checkout-btn');
  checkoutButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      if (CHECKOUT_URL.startsWith('#')) {
        e.preventDefault();
        const targetElement = document.querySelector(CHECKOUT_URL);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        window.location.href = CHECKOUT_URL;
      }
    });
  });

  // Botão do cabeçalho rola suavemente até a oferta
  const headerBtn = document.querySelector('.js-header-cta');
  if (headerBtn) {
    headerBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const offerSection = document.querySelector('#oferta');
      if (offerSection) {
        offerSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Accordion FAQ logic
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  faqTriggers.forEach(trigger => {
    trigger.addEventListener('click', () => {
      const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
      trigger.setAttribute('aria-expanded', !isExpanded);
      const faqItem = trigger.closest('.faq-item');
      if (faqItem) {
        faqItem.classList.toggle('is-open', !isExpanded);
      }
      const panel = document.getElementById(trigger.getAttribute('aria-controls'));
      if (panel) {
        panel.setAttribute('aria-hidden', isExpanded);
      }
    });

    // Keyboard navigation (Arrow keys, Home, End)
    trigger.addEventListener('keydown', (e) => {
      const triggersArray = Array.from(faqTriggers);
      const currentIndex = triggersArray.indexOf(trigger);
      let targetIndex;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          targetIndex = (currentIndex + 1) % triggersArray.length;
          triggersArray[targetIndex].focus();
          break;
        case 'ArrowUp':
          e.preventDefault();
          targetIndex = (currentIndex - 1 + triggersArray.length) % triggersArray.length;
          triggersArray[targetIndex].focus();
          break;
        case 'Home':
          e.preventDefault();
          triggersArray[0].focus();
          break;
        case 'End':
          e.preventDefault();
          triggersArray[triggersArray.length - 1].focus();
          break;
      }
    });
  });

  // ── Carrossel de Imagens da Solução ──────────────────────────────
  (function initSolCarousel() {
    const wrapper  = document.getElementById('sol-carousel');
    const track    = document.getElementById('sol-carousel-track');
    const dotsEl   = document.getElementById('sol-carousel-dots');
    const prevBtn  = document.getElementById('sol-carousel-prev');
    const nextBtn  = document.getElementById('sol-carousel-next');

    if (!wrapper || !track) return;

    const slides        = Array.from(track.querySelectorAll('.sol-carousel__slide'));
    const dots          = dotsEl ? Array.from(dotsEl.querySelectorAll('.sol-carousel__dot')) : [];
    const total         = slides.length;
    const AUTOPLAY_MS   = 4000;
    const RESUME_MS     = 3000;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let currentIndex = 0;
    let autoplayTimer = null;
    let resumeTimer   = null;
    let isDragging    = false;
    let startX        = 0;
    let dragDelta     = 0;

    /* ── helpers ── */
    function getSlideWidth() {
      return slides[0] ? slides[0].offsetWidth : 0;
    }

    function goTo(index, animate) {
      if (animate === undefined) animate = true;

      // Infinite loop with modular arithmetic
      currentIndex = ((index % total) + total) % total;

      if (!animate || reducedMotion) {
        track.classList.add('is-dragging');
      } else {
        track.classList.remove('is-dragging');
      }

      track.style.transform = `translateX(${-(currentIndex * getSlideWidth())}px)`;

      // Re-enable transitions after next frame (when called without animation)
      if (!animate || reducedMotion) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => track.classList.remove('is-dragging'));
        });
      }

      updateDots();
    }

    function updateDots() {
      dots.forEach((dot, i) => {
        const active = i === currentIndex;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    }

    /* ── autoplay ── */
    function startAutoplay() {
      if (autoplayTimer) return;
      autoplayTimer = setInterval(() => goTo(currentIndex + 1), AUTOPLAY_MS);
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function pauseAndScheduleResume() {
      stopAutoplay();
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(startAutoplay, RESUME_MS);
    }

    /* ── drag / swipe ── */
    function onDragStart(clientX) {
      isDragging = true;
      startX = clientX;
      dragDelta = 0;
      track.classList.add('is-dragging');
      pauseAndScheduleResume();
    }

    function onDragMove(clientX) {
      if (!isDragging) return;
      dragDelta = clientX - startX;
      const baseOffset = -(currentIndex * getSlideWidth());
      track.style.transform = `translateX(${baseOffset + dragDelta}px)`;
    }

    function onDragEnd() {
      if (!isDragging) return;
      isDragging = false;
      track.classList.remove('is-dragging');

      const threshold = getSlideWidth() * 0.2; // 20% do slide para navegar
      if (dragDelta < -threshold) {
        goTo(currentIndex + 1);
      } else if (dragDelta > threshold) {
        goTo(currentIndex - 1);
      } else {
        goTo(currentIndex); // snap de volta sem trocar
      }
      dragDelta = 0;
    }

    // Touch events (mobile)
    wrapper.addEventListener('touchstart', (e) => {
      onDragStart(e.touches[0].clientX);
    }, { passive: true });

    wrapper.addEventListener('touchmove', (e) => {
      if (isDragging) onDragMove(e.touches[0].clientX);
    }, { passive: true });

    wrapper.addEventListener('touchend',   onDragEnd, { passive: true });
    wrapper.addEventListener('touchcancel', onDragEnd, { passive: true });

    // Pointer events (mouse drag no desktop)
    wrapper.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') {
        onDragStart(e.clientX);
        wrapper.setPointerCapture(e.pointerId);
      }
    });
    wrapper.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'mouse' && isDragging) onDragMove(e.clientX);
    });
    wrapper.addEventListener('pointerup', (e) => {
      if (e.pointerType === 'mouse') onDragEnd();
    });
    wrapper.addEventListener('pointercancel', onDragEnd);

    // Previne arrastar imagem nativamente
    wrapper.addEventListener('dragstart', (e) => e.preventDefault());

    /* ── setas ── */
    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        goTo(currentIndex - 1);
        pauseAndScheduleResume();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        goTo(currentIndex + 1);
        pauseAndScheduleResume();
      });
    }

    /* ── dots ── */
    dots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goTo(i);
        pauseAndScheduleResume();
      });
    });

    /* ── navegação por teclado ── */
    wrapper.setAttribute('tabindex', '0');
    wrapper.addEventListener('keydown', (e) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault();
          goTo(currentIndex - 1);
          pauseAndScheduleResume();
          break;
        case 'ArrowRight':
          e.preventDefault();
          goTo(currentIndex + 1);
          pauseAndScheduleResume();
          break;
        case 'Home':
          e.preventDefault();
          goTo(0);
          pauseAndScheduleResume();
          break;
        case 'End':
          e.preventDefault();
          goTo(total - 1);
          pauseAndScheduleResume();
          break;
      }
    });

    /* ── pausa no hover / foco (desktop) ── */
    wrapper.addEventListener('mouseenter', stopAutoplay);
    wrapper.addEventListener('mouseleave', startAutoplay);
    wrapper.addEventListener('focusin',    stopAutoplay);
    wrapper.addEventListener('focusout',   startAutoplay);

    /* ── só roda autoplay quando visível (IntersectionObserver) ── */
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startAutoplay();
          } else {
            stopAutoplay();
          }
        });
      }, { threshold: 0.3 });
      observer.observe(wrapper);
    } else {
      startAutoplay();
    }

    /* ── recalcula posição no resize (sem reflow brusco) ── */
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => goTo(currentIndex, false), 100);
    });

    /* ── init ── */
    goTo(0, false);
  })();
});
