const vagaService = require('../services/vagaService');

// Cadastrar vaga
async function cadastrar(req, res) {
    try {
        const resultado = await vagaService.cadastrar(
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao cadastrar vaga:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao cadastrar vaga.'
        });
    }
}

// Listar as próprias vagas
async function listar(req, res) {
    try {
        const resultado = await vagaService.listar(
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao listar vagas:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao listar vagas.'
        });
    }
}

// Consultar vaga
async function buscarPorId(req, res) {
    try {
        const resultado = await vagaService.buscarPorId(
            req.params.id,
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao consultar vaga:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao consultar vaga.'
        });
    }
}

// Atualizar vaga
async function atualizar(req, res) {
    try {
        const resultado = await vagaService.atualizar(
            req.params.id,
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao atualizar vaga:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao atualizar vaga.'
        });
    }
}

// Alterar disponibilidade
async function alterarSituacao(req, res) {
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
        console.error(
            'Erro ao alterar disponibilidade:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao alterar disponibilidade.'
        });
    }
}

// Excluir vaga
async function excluir(req, res) {
    try {
        const resultado = await vagaService.excluir(
            req.params.id,
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao excluir vaga:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao excluir vaga.'
        });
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
