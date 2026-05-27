const form = document.getElementById('contactForm');
const messageEl = document.getElementById('formMessage');

if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    messageEl.textContent = 'Thanks! Your message is ready to be sent. We will contact you shortly.';
    form.reset();
  });
}
