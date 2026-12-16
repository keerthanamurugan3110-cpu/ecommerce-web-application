document.addEventListener('DOMContentLoaded', () => {
  const register = document.getElementById('register-form');
  if (register) register.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const data = await api('/auth/register', { method: 'POST', body: JSON.stringify({
        name: register.name.value, email: register.email.value, password: register.password.value
      })});
      saveSession(data); location.href = 'index.html';
    } catch (err) { showMessage('form-message', err.message, true); }
  });
  const login = document.getElementById('login-form');
  if (login) login.addEventListener('submit', async e => {
    e.preventDefault();
    try {
      const data = await api('/auth/login', { method: 'POST', body: JSON.stringify({
        email: login.email.value, password: login.password.value
      })});
      saveSession(data); location.href = data.user.role === 'admin' ? 'admin.html' : 'index.html';
    } catch (err) { showMessage('form-message', err.message, true); }
  });
});
