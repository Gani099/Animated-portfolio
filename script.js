// script.js - safe DOM-ready version with defensive checks

document.addEventListener('DOMContentLoaded', () => {
  // set year if element exists
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Expose contact handler globally so inline onsubmit="return handleContact(event)" works.
  window.handleContact = function (e) {
    e = e || window.event;
    if (e.preventDefault) e.preventDefault();

    // Find the form element reliably
    const form = (e.target && (e.target.tagName === 'FORM' ? e.target : e.target.closest && e.target.closest('form'))) || document.getElementById('contactForm');

    if (!form) {
      alert('Form not found. Please check the HTML id/name.');
      return false;
    }

    const name = (form.name && form.name.value) ? form.name.value.trim() : '';
    const email = (form.email && form.email.value) ? form.email.value.trim() : '';
    const message = (form.message && form.message.value) ? form.message.value.trim() : '';

    // Simple validation
    if (!name || !email || !message) {
      alert('Please fill all fields before sending.');
      return false;
    }

    // Mock submit behaviour
    
    return false; // keep inline onsubmit behavior consistent
  };

  // Expose projectDetails globally for onclick handlers in HTML
  window.projectDetails = function (name) {
    if (!name) name = 'Project';
    alert(name + '\n\nIf you want, I can add a live demo link or detailed project page for this project.');
  };

  // Intersection Observer: reveal elements when scrolled into view (defensive)
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  } else {
    // Fallback: just make them visible if IntersectionObserver not supported
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('in-view'));
  }
});