const express = require('express');
const authController = require('../controllers/authController');
const perfilController = require('../controllers/perfilController');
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

router.put(
    '/me',
    autenticar,
    perfilController.atualizar
);

module.exports = router;
