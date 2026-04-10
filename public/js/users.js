let currentUsers = [];

// Utility: Show alert
function showAlert(msg, type = 'error') {
    const alertEl = document.getElementById('alert');
    if (!alertEl) return;
    alertEl.textContent = msg;
    alertEl.className = `alert alert-${type}`;
    alertEl.style.display = 'block';
    setTimeout(() => { alertEl.style.display = 'none'; }, 4000);
}

document.addEventListener('DOMContentLoaded', async () => {
    // Check auth status first
    try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        if (!data.success) {
            window.location.href = 'login.html';
            return;
        }
    } catch (err) {
        window.location.href = 'login.html';
        return;
    }

    loadUsers();

    // Logout handling
    document.getElementById('logoutBtn').addEventListener('click', async () => {
        await fetch('/api/auth/logout');
        window.location.href = 'login.html';
    });

    // Modal close handlers
    document.getElementById('cancelEditBtn').addEventListener('click', closeModal);
    document.getElementById('saveEditBtn').addEventListener('click', saveUserEdit);
});

async function loadUsers() {
    try {
        const res = await fetch('/api/users');
        const data = await res.json();
        
        if (data.success) {
            currentUsers = data.data;
            renderUsersTable();
        }
    } catch (err) {
        showAlert('Failed to load users');
    }
}

function renderUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    if (currentUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" class="loading-text">No users found in database.</td></tr>';
        return;
    }

    currentUsers.forEach(user => {
        const date = new Date(user.createdAt).toLocaleDateString();
        const initial = user.name.charAt(0).toUpperCase();

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="user-cell">
                    <div class="avatar">${initial}</div>
                    <strong>${user.name}</strong>
                </div>
            </td>
            <td>${user.email}</td>
            <td><span class="badge">Active</span></td>
            <td>${date}</td>
            <td>
                <button class="btn-sm btn-edit" onclick="openEditModal('${user._id}')">Edit</button>
                <button class="btn-sm btn-delete" onclick="deleteUser('${user._id}')">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function deleteUser(id) {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) return;

    try {
        const res = await fetch(`/api/users/${id}`, { method: 'DELETE' });
        const data = await res.json();

        if (data.success) {
            showAlert('User deleted successfully', 'success');
            loadUsers();
        } else {
            showAlert(data.message || 'Failed to delete user');
        }
    } catch (err) {
        showAlert('Server error while deleting');
    }
}

function openEditModal(id) {
    const user = currentUsers.find(u => u._id === id);
    if (!user) return;

    document.getElementById('editUserId').value = user._id;
    document.getElementById('editName').value = user.name;
    document.getElementById('editEmail').value = user.email;
    document.getElementById('editPassword').value = '';

    document.getElementById('editModal').classList.add('active');
}

function closeModal() {
    document.getElementById('editModal').classList.remove('active');
}

async function saveUserEdit() {
    const id = document.getElementById('editUserId').value;
    const name = document.getElementById('editName').value;
    const email = document.getElementById('editEmail').value;
    const password = document.getElementById('editPassword').value;

    const payload = { name, email };
    if (password) payload.password = password;

    try {
        const res = await fetch(`/api/users/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await res.json();

        if (data.success) {
            showAlert('User updated successfully', 'success');
            closeModal();
            loadUsers();
        } else {
            showAlert(data.message || 'Failed to update user');
        }
    } catch (err) {
        showAlert('Server error while updating');
    }
}
