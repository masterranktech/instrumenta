document.addEventListener('DOMContentLoaded', () => {
  const rootElement = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;
  const floatingHeader = document.getElementById('floatingHeader');
  const timeText = document.getElementById('timeText');
  const timeBadge = document.getElementById('timeBadge');

  // ==========================================
  // 1. Theme Engine (Light / Dark Mode)
  // ==========================================
  const savedTheme = localStorage.getItem('theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = rootElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }

  function setTheme(theme) {
    rootElement.setAttribute('data-theme', theme);
    if (!themeIcon) return;

    if (theme === 'light') {
      themeIcon.classList.remove('fa-moon');
      themeIcon.classList.add('fa-sun');
    } else {
      themeIcon.classList.remove('fa-sun');
      themeIcon.classList.add('fa-moon');
    }
  }

  // ==========================================
  // 2. Real-Time Digital Clock with Time State
  // ==========================================
  function updateClock() {
    if (!timeText) return;

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();

    const formattedHours = String(hours).padStart(2, '0');
    const formattedMinutes = String(minutes).padStart(2, '0');
    timeText.textContent = `${formattedHours}:${formattedMinutes}`;

    if (timeBadge) {
      if (hours >= 6 && hours < 12) {
        timeBadge.style.borderColor = '#2b6aff';
      } else if (hours >= 12 && hours < 18) {
        timeBadge.style.borderColor = '#ce5730';
      } else {
        timeBadge.style.borderColor = '#9042b5';
      }
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  // ==========================================
  // 3. Scroll Header Fade Effect
  // ==========================================
  window.addEventListener('scroll', () => {
    if (!floatingHeader) return;
    if (window.scrollY > 80) {
      floatingHeader.classList.add('is-scrolled');
    } else {
      floatingHeader.classList.remove('is-scrolled');
    }
  });
});