const express = require('express');

const authController = require('../controllers/authController');
const perfilController = require('../controllers/perfilController');

const autenticar = require('../middlewares/authMiddleware');
const validarJson = require('../middlewares/validarJsonMiddleware');

const {
    loginLimiter,
    cadastroLimiter
} = require('../middlewares/rateLimitMiddleware');

const router = express.Router();

// Rotas públicas
router.post(
    '/cadastro',
    cadastroLimiter,
    validarJson,
    authController.cadastrar
);

router.post(
    '/login',
    loginLimiter,
    validarJson,
    authController.login
);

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
    validarJson,
    perfilController.atualizar
);

module.exports = router;
