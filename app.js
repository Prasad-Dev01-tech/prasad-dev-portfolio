document.querySelectorAll('.demo-test').forEach((button) => {
  button.addEventListener('click', () => {
    const original = button.textContent;
    button.textContent = '200 OK ✓';
    window.setTimeout(() => { button.textContent = original; }, 1400);
  });
});

// Reveal sections as they enter the viewport, with a safe fallback.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('is-visible'));
}

