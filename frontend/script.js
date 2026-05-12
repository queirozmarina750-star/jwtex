const loginForm = document.getElementById('login-form');
const message = document.getElementById('message');

const API_URL = 'http://localhost:3000';

// Se já estiver logado, vai direto para grupo.html
const tokenExistente = localStorage.getItem('jwt-token');
if (tokenExistente) {
    verificarToken(tokenExistente);
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();

        if (data.auth) {
            localStorage.setItem('jwt-token', data.token);
            window.location.href = 'grupo.html';
        } else {
            message.textContent = data.message;
        }
    } catch (error) {
        message.textContent = 'Erro ao conectar ao servidor.';
    }
});

async function verificarToken(token) {
    try {
        const response = await fetch(`${API_URL}/verificar`, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });

        if (response.ok) {
            window.location.href = 'grupo.html';
        } else {
            localStorage.removeItem('jwt-token');
        }
    } catch (error) {
        localStorage.removeItem('jwt-token');
    }
}