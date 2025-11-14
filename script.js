document.getElementById('registerForm')?.addEventListener('submit', function(e) {
  const email = e.target.email.value;
  const password = e.target.password.value;

  if (!email.includes('@')) {
    alert('Invalid email');
    e.preventDefault();
  }

  if (password.length < 6) {
    alert('Password must be at least 6 characters');
    e.preventDefault();
  }
});

document.getElementById('loginForm')?.addEventListener('submit', function(e) {
  const email = e.target.email.value;
  const password = e.target.password.value;

  if (!email || !password) {
    alert('Please fill all fields');
    e.preventDefault();
  }
});