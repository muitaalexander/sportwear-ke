// Theme toggle with persistence
(function initTheme() {
  const saved = localStorage.getItem('theme') || 'dark';
  if (saved === 'light') document.documentElement.classList.add('light');
  updateThemeIcon();

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      const isLight = document.documentElement.classList.contains('light');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      updateThemeIcon();
    });
  }
  function updateThemeIcon() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isLight = document.documentElement.classList.contains('light');
    btn.textContent = isLight ? '🌞' : '🌙';
  }
})();

// Dynamic greeting and date on homepage
(function greetingAndDate() {
  const greetingEl = document.getElementById('greeting');
  const dateEl = document.getElementById('today-date');
  if (!greetingEl || !dateEl) return;

  const now = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 18 ? 'Good afternoon' : 'Good evening';

  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  dateEl.textContent = now.toLocaleDateString(undefined, options);
  greetingEl.textContent = `${greeting}, welcome to Sportswear.KE`;
})();

// Simple cart count using localStorage
(function cartInit() {
  const cartKey = 'cartCount';
  const cartCountEl = document.getElementById('cart-count');

  function renderCount() {
    const count = Number(localStorage.getItem(cartKey)) || 0;
    if (cartCountEl) cartCountEl.textContent = count;
  }

  renderCount();

  // Attach to all add-to-cart buttons
  const buttons = document.querySelectorAll('.add-to-cart');
  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const count = Number(localStorage.getItem(cartKey)) || 0;
      localStorage.setItem(cartKey, count + 1);
      renderCount();
      // Optional feedback
      btn.textContent = 'Added ✓';
      setTimeout(() => (btn.textContent = 'Add to Cart'), 1200);
    });
  });
})();

// Contact form validation
(function formValidation() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  const errName = document.getElementById('error-name');
  const errEmail = document.getElementById('error-email');
  const errMessage = document.getElementById('error-message');
  const success = document.getElementById('success-msg');

  function validateEmail(value) {
    // Minimal requirement: must include "@"
    return value.includes('@') && value.indexOf('@') > 0 && value.indexOf('@') < value.length - 1;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!name.value.trim()) {
      errName.textContent = 'Please enter your name.';
      valid = false;
    } else {
      errName.textContent = '';
    }

    if (!email.value.trim()) {
      errEmail.textContent = 'Please enter your email.';
      valid = false;
    } else if (!validateEmail(email.value.trim())) {
      errEmail.textContent = 'Email must contain "@" and be valid.';
      valid = false;
    } else {
      errEmail.textContent = '';
    }

    if (!message.value.trim()) {
      errMessage.textContent = 'Please enter a message.';
      valid = false;
    } else {
      errMessage.textContent = '';
    }

    if (valid) {
      success.hidden = false;
      form.reset();
    }
  });
})();