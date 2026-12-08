const republicaService = require('../services/republicaService');

// Cadastrar república
async function cadastrar(req, res, next) {
    try {
        const resultado = await republicaService.cadastrar(
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Listar as próprias repúblicas
async function listar(req, res, next) {
    try {
        const resultado = await republicaService.listar(
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Consultar uma república
async function buscarPorId(req, res, next) {
    try {
        const resultado = await republicaService.buscarPorId(
            req.params.id,
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Atualizar república
async function atualizar(req, res, next) {
    try {
        const resultado = await republicaService.atualizar(
            req.params.id,
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar
};
