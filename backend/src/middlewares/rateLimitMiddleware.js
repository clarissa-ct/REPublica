const { rateLimit } = require('express-rate-limit');

// Limitação de tentativas de login
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        mensagem: 'Muitas tentativas de login. Tente novamente em 15 minutos.'
    }
});

// Limitação de requisições de cadastro
const cadastroLimiter = rateLimit({
    windowMs: 60 * 60 * 1000,
    limit: 5,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
        mensagem: 'Limite de cadastros atingido. Tente novamente mais tarde.'
    }
});

module.exports = {
    loginLimiter,
    cadastroLimiter
};
