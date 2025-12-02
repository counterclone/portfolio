
// Smooth scrolling for nav links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const targetId = link.getAttribute('href');
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
  
  // Theme toggle (light/dark)
  const toggleBtn = document.getElementById('themeToggle');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  
  // Initialize theme based on system preference
  if (prefersLight) document.documentElement.classList.add('light');
  
  toggleBtn?.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
      document.documentElement.classList.toggle('dark');
  });