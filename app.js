'use strict';
(() => {
  const phone = '5582991064614';
  const messages = {
    gestante: 'Olá! Estou grávida e gostaria de orientação sobre meu direito ao salário-maternidade. Vim pela página do escritório.',
    nascimento: 'Olá! Meu bebê já nasceu e gostaria de orientação sobre o pedido de salário-maternidade. Vim pela página do escritório.',
    negativa: 'Olá! Meu pedido de salário-maternidade foi negado e gostaria de uma análise da decisão. Vim pela página do escritório.'
  };
  const labels = {
    gestante: 'Você selecionou: estou grávida. Vamos conversar sobre sua situação.',
    nascimento: 'Você selecionou: meu bebê já nasceu. Vamos entender seu caso.',
    negativa: 'Você selecionou: meu pedido foi negado. Vamos entender a decisão.'
  };
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
  document.querySelectorAll('[data-situation]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.situation;
      document.querySelectorAll('[data-situation]').forEach(other => {
        const selected = other === button;
        other.setAttribute('aria-pressed', String(selected));
        other.querySelector('.choice-mark').textContent = selected ? '✓' : '+';
      });
      document.getElementById('selection-text').textContent = labels[key];
      const cta = document.getElementById('situation-cta');
      cta.href = `https://wa.me/${phone}?text=${encodeURIComponent(messages[key])}`;
    });
  });
  // Local event hook only. No Google tag or external analytics is installed.
  // No name, phone, documents or chosen situation are included in the event.
  document.querySelectorAll('.wa').forEach(link => {
    link.addEventListener('click', () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({event: 'whatsapp_click', page_type: 'salario_maternidade', placement: link.dataset.placement || 'pagina'});
    });
  });
})();
