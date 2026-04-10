document.addEventListener('DOMContentLoaded', async () => {
    // Check auth status
    try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();

        if (!data.success) {
            window.location.href = 'login.html';
            return;
        }

        // Display user info
        document.getElementById('userName').textContent = data.data.name;
        document.getElementById('userEmail').textContent = data.data.email;

        // Fetch user count for stats
        const usersRes = await fetch('/api/users');
        const usersData = await usersRes.json();
        
        if (usersData.success) {
            document.getElementById('totalUsers').textContent = usersData.data.length;
        }
    } catch (err) {
        console.error('Auth check failed:', err);
        window.location.href = 'login.html';
    }

    // Logout handling
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            try {
                await fetch('/api/auth/logout');
                window.location.href = 'login.html';
            } catch (err) {
                console.error('Logout failed:', err);
            }
        });
    }
});
