const express = require('express');
const vagaController = require('../controllers/vagaController');
const autenticar = require('../middlewares/authMiddleware');
const validarJson = require('../middlewares/validarJsonMiddleware');

const router = express.Router();

// Todas as rotas exigem autenticação
router.use(autenticar);

// Cadastrar vaga
router.post(
    '/',
    validarJson,
    vagaController.cadastrar
);

// Listar as próprias vagas
router.get('/', vagaController.listar);

// Consultar uma vaga
router.get('/:id', vagaController.buscarPorId);

// Atualizar vaga
router.put(
    '/:id',
    validarJson,
    vagaController.atualizar
);

// Alterar disponibilidade
router.patch(
    '/:id/situacao',
    validarJson,
    vagaController.alterarSituacao
);

// Excluir vaga
router.delete('/:id', vagaController.excluir);

module.exports = router;
