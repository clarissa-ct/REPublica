const vagaService = require('../services/vagaService');

// Cadastrar vaga
async function cadastrar(req, res, next) {
    try {
        const resultado = await vagaService.cadastrar(
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Listar as próprias vagas
async function listar(req, res, next) {
    try {
        const resultado = await vagaService.listar(
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Consultar vaga
async function buscarPorId(req, res, next) {
    try {
        const resultado = await vagaService.buscarPorId(
            req.params.id,
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

// Atualizar vaga
async function atualizar(req, res, next) {
    try {
        const resultado = await vagaService.atualizar(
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

// Alterar disponibilidade
async function alterarSituacao(req, res, next) {
    try {
        const resultado =
            await vagaService.alterarSituacao(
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

// Excluir vaga
async function excluir(req, res, next) {
    try {
        const resultado = await vagaService.excluir(
            req.params.id,
            req.responsavel.id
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
    atualizar,
    alterarSituacao,
    excluir
};
