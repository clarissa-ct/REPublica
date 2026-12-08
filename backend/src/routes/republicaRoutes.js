const express = require('express');
const republicaController = require('../controllers/republicaController');
const autenticar = require('../middlewares/authMiddleware');

const router = express.Router();

// Todas as rotas exigem autenticação
router.use(autenticar);

// Cadastro
router.post('/', republicaController.cadastrar);

// Listagem das próprias repúblicas
router.get('/', republicaController.listar);

// Consulta por ID
router.get('/:id', republicaController.buscarPorId);

// Atualização
router.put('/:id', republicaController.atualizar);

module.exports = router;
