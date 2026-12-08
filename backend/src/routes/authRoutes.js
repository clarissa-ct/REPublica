const express = require('express');
const authController = require('../controllers/authController');
const autenticar = require('../middlewares/authMiddleware');

const router = express.Router();

// Rotas públicas
router.post('/cadastro', authController.cadastrar);
router.post('/login', authController.login);
router.post('/logout', authController.logout);

// Rotas protegidas
router.get(
    '/me',
    autenticar,
    authController.verificarAutenticacao
);

module.exports = router;
