/**
 * Remédios da Natureza — Scripts da Página de Vendas
 */

document.addEventListener('DOMContentLoaded', () => {
  // URL de checkout (placeholder configurável para integração futura)
  const CHECKOUT_URL = '#oferta';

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
});
