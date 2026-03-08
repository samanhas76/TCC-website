const revealItems = document.querySelectorAll('.reveal');
const counters = document.querySelectorAll('.counter');
const forms = document.querySelectorAll('[data-contact-form]');

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    const delay = Number(entry.target.dataset.delay || 0);
    setTimeout(() => entry.target.classList.add('show'), delay);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.2 });

revealItems.forEach((item) => revealObserver.observe(item));

function animateCounter(el) {
  const target = Number(el.dataset.target || 0);
  const duration = 1400;
  const start = performance.now();

  function step(time) {
    const progress = Math.min((time - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(target * eased);

    el.textContent = `${value.toLocaleString('en-US')}${target >= 1000 ? '+' : ''}`;

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) {
      return;
    }

    animateCounter(entry.target);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.45 });

counters.forEach((counter) => counterObserver.observe(counter));

forms.forEach((form) => {
  const nextField = form.querySelector('[data-next-field]');

  if (nextField) {
    const nextUrl = new URL(window.location.href);
    nextUrl.search = '';
    nextUrl.hash = 'contact';
    nextUrl.searchParams.set('sent', '1');
    nextField.value = nextUrl.toString();
  }
});

const sentFlag = new URLSearchParams(window.location.search).get('sent');
if (sentFlag === '1') {
  document.querySelectorAll('.form-status').forEach((node) => {
    node.textContent = node.dataset.sentMessage || 'Message sent successfully.';
    node.classList.add('visible');
  });

  const cleanUrl = new URL(window.location.href);
  cleanUrl.searchParams.delete('sent');
  history.replaceState({}, '', cleanUrl.toString());
}

const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}
