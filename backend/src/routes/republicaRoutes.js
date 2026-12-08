const express = require('express');
const republicaController = require('../controllers/republicaController');
const autenticar = require('../middlewares/authMiddleware');
const validarJson = require('../middlewares/validarJsonMiddleware');

const router = express.Router();

// Todas as rotas exigem autenticação
router.use(autenticar);

// Cadastro
router.post(
    '/',
    validarJson,
    republicaController.cadastrar
);

// Listagem
router.get('/', republicaController.listar);

// Consulta por ID
router.get('/:id', republicaController.buscarPorId);

// Atualização
router.put(
    '/:id',
    validarJson,
    republicaController.atualizar
);

module.exports = router;
