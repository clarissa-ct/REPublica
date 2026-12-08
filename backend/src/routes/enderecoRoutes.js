const express = require('express');
const { rateLimit } = require('express-rate-limit');

const enderecoController =
    require('../controllers/enderecoController');

const autenticar =
    require('../middlewares/authMiddleware');

const router = express.Router();

// Limita consultas excessivas ao ViaCEP
const cepLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        mensagem: 'Muitas consultas de CEP. Tente novamente mais tarde.'
    }
});

// Consulta de endereço
router.get(
    '/cep/:cep',
    autenticar,
    cepLimiter,
    enderecoController.consultarCep
);

module.exports = router;
