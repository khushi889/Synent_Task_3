// ============================
//  Toggle Password Visibility
// ============================
function togglePass() {
  const input = document.getElementById('password');
  const btn   = document.querySelector('.toggle-pass');
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';

  // Swap icon
  btn.innerHTML = isHidden
    ? `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" width="17" height="17">
        <path d="M3 3l14 14M8.46 8.53A2.5 2.5 0 0 0 12.5 12" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
        <path d="M5.28 5.32C3.3 6.7 2 9 2 9s3 6 8 6c1.6 0 3-.46 4.2-1.2M9 4.1C9.32 4.04 9.66 4 10 4c5 0 8 5 8 5a13.6 13.6 0 0 1-2.29 2.9" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
       </svg>`
    : `<svg viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" width="17" height="17">
        <path d="M2 10S5 4 10 4s8 6 8 6-3 6-8 6-8-6-8-6Z" stroke="currentColor" stroke-width="1.2"/>
        <circle cx="10" cy="10" r="2.5" stroke="currentColor" stroke-width="1.2"/>
       </svg>`;
}

// ============================
//  Toast Notification
// ============================
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

// ============================
//  Login Handler
// ============================
function handleLogin() {
  const email    = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const btn      = document.querySelector('.login-btn');
  const btnText  = btn.querySelector('.btn-text');

  // Basic validation
  if (!email) {
    shakeInput('email');
    showToast('Please enter your email address.');
    return;
  }
  if (!isValidEmail(email)) {
    shakeInput('email');
    showToast('Please enter a valid email address.');
    return;
  }
  if (!password) {
    shakeInput('password');
    showToast('Please enter your password.');
    return;
  }
  if (password.length < 6) {
    shakeInput('password');
    showToast('Password must be at least 6 characters.');
    return;
  }

  // Simulate loading
  btn.classList.add('loading');
  btnText.textContent = 'Signing in';
  btn.querySelector('.btn-arrow').style.opacity = '0';

  setTimeout(() => {
    btn.classList.remove('loading');
    btnText.textContent = 'Continue';
    btn.querySelector('.btn-arrow').style.opacity = '1';
    showToast('✓ Login successful! Redirecting…');
  }, 1800);
}

// ============================
//  Helpers
// ============================
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function shakeInput(id) {
  const input = document.getElementById(id);
  input.classList.remove('shake');
  void input.offsetWidth; // reflow
  input.classList.add('shake');
  input.addEventListener('animationend', () => input.classList.remove('shake'), { once: true });

  // Add shake keyframes if not present
  if (!document.getElementById('shake-style')) {
    const style = document.createElement('style');
    style.id = 'shake-style';
    style.textContent = `
      @keyframes shake {
        0%,100%{transform:translateX(0)}
        20%    {transform:translateX(-6px)}
        40%    {transform:translateX(6px)}
        60%    {transform:translateX(-4px)}
        80%    {transform:translateX(4px)}
      }
      .shake { animation: shake .4s cubic-bezier(.36,.07,.19,.97) both; border-color: #e05252 !important; }
    `;
    document.head.appendChild(style);
  }
}

// ============================
//  Enter key support
// ============================
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleLogin();
});
