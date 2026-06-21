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
