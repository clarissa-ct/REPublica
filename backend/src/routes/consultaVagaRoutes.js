const express = require('express');

const consultaVagaController =
    require('../controllers/consultaVagaController');

const router = express.Router();

// Listagem, pesquisa, filtros e ordenação
router.get('/', consultaVagaController.listar);

// Detalhes e contato da vaga
router.get('/:id', consultaVagaController.buscarPorId);

module.exports = router;
