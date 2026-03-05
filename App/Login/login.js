const form = document.getElementById('loginForm');
const username = document.getElementById('username');
const password = document.getElementById('password');
const errorMsg = document.getElementById('errorMessage');
const loginBtn = document.querySelector('.login-btn');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  // Reset borders
  [username, password].forEach(el => el.style.borderColor = '');

  if (username.value === 'admin' && password.value === 'admin') {
    loginBtn.textContent = '✓ Access Granted';
    loginBtn.classList.add('success-btn');
    loginBtn.style.pointerEvents = 'none';
    setTimeout(() => (window.location.href = '../index.html'), 1000);
  } else {
    errorMsg.style.display = 'block';
    [username, password].forEach(el => (el.style.borderBottomColor = '#ff4500'));
    setTimeout(() => {
      errorMsg.style.display = 'none';
      [username, password].forEach(el => (el.style.borderBottomColor = ''));
    }, 3000);
  }
});

[username, password].forEach(input =>
  input.addEventListener('input', () => {
    errorMsg.style.display = 'none';
    input.style.borderBottomColor = '';
  })
);

window.addEventListener('load', () => username.focus());
