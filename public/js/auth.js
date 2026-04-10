// Utility: Show alert
function showAlert(msg, type = 'error') {
    const alertEl = document.getElementById('alert');
    if (!alertEl) return;
    alertEl.textContent = msg;
    alertEl.className = `alert alert-${type}`;
    alertEl.style.display = 'block';
    setTimeout(() => { alertEl.style.display = 'none'; }, 4000);
}

// ---- SIGNUP FORM ----
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;

        // Frontend validation
        if (!name || !email || !password || !confirmPassword) {
            return showAlert('All fields are required.');
        }
        if (password.length < 6) {
            return showAlert('Password must be at least 6 characters.');
        }
        if (password !== confirmPassword) {
            return showAlert('Passwords do not match.');
        }

        try {
            const res = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await res.json();

            if (data.success) {
                showAlert('Account created! Redirecting...', 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 1200);
            } else {
                // Handle specific cases
                if (data.message === 'User already exists') {
                    showAlert('An account with this email already exists.');
                } else if (data.errors) {
                    showAlert(data.errors[0].msg);
                } else {
                    showAlert(data.message || 'Something went wrong.');
                }
            }
        } catch (err) {
            showAlert('Could not connect to server. Make sure the server is running.');
            console.error(err);
        }
    });
}

// ---- LOGIN FORM ----
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Frontend validation
        if (!email || !password) {
            return showAlert('Please enter both email and password.');
        }

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (data.success) {
                showAlert('Login successful! Redirecting...', 'success');
                setTimeout(() => { window.location.href = 'dashboard.html'; }, 1000);
            } else {
                if (data.message === 'Invalid credentials') {
                    showAlert('Invalid email or password. Please try again.');
                } else if (data.errors) {
                    showAlert(data.errors[0].msg);
                } else {
                    showAlert(data.message || 'Something went wrong.');
                }
            }
        } catch (err) {
            showAlert('Could not connect to server. Make sure the server is running.');
            console.error(err);
        }
    });
}
