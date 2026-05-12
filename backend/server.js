const express = require('express');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(express.json());
app.use(cors());

// Servir arquivos do frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Chave secreta
const SEGREDO = 'minha_chave_super_secreta_123';

// Usuário cadastrado
const usuarioCadastrado = {
    id: 1,
    username: 'marina',
    password: '123456'
};

// Rota de login
app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (
        username === usuarioCadastrado.username &&
        password === usuarioCadastrado.password
    ) {
        const token = jwt.sign(
            { userId: usuarioCadastrado.id },
            SEGREDO,
            { expiresIn: '1h' }
        );

        return res.json({
            auth: true,
            token: token
        });
    }

    return res.status(401).json({
        auth: false,
        message: 'Login inválido!'
    });
});

// Middleware para verificar token
function verificarToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({
            message: 'Token não fornecido.'
        });
    }

    jwt.verify(token, SEGREDO, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: 'Token inválido ou expirado.'
            });
        }

        req.userId = decoded.userId;
        next();
    });
}

// Rota protegida
app.get('/verificar', verificarToken, (req, res) => {
    res.json({
        auth: true,
        message: 'Token válido.'
    });
});

// Iniciar servidor
app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});