'use strict';

// Google Tag устанавливается отдельно в head каждой HTML-страницы.

const form = document.querySelector('#contact-form');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    document.querySelector('#form-status').textContent =
      'Готово! Учебная форма проверена. Данные никуда не отправлены.';
    form.reset();
  });
}

// Отслеживание кнопки «Посмотреть программу»
const programCta = document.querySelector('#program-cta');

if (programCta) {
  programCta.addEventListener('click', () => {
    document.querySelector('#program-preview').hidden = false;

    if (typeof gtag === 'function') {
      gtag('event', 'cta_click', {
        button_name: 'program',
        page_section: 'hero',
      });
    }
  });
}
