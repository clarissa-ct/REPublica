const republicaService = require('../services/republicaService');

// Cadastrar república
async function cadastrar(req, res) {
    try {
        const resultado = await republicaService.cadastrar(
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao cadastrar república:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao cadastrar república.'
        });
    }
}

// Listar as próprias repúblicas
async function listar(req, res) {
    try {
        const resultado = await republicaService.listar(
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao listar repúblicas:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao listar repúblicas.'
        });
    }
}

// Consultar uma república
async function buscarPorId(req, res) {
    try {
        const resultado = await republicaService.buscarPorId(
            req.params.id,
            req.responsavel.id
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao consultar república:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao consultar república.'
        });
    }
}

// Atualizar república
async function atualizar(req, res) {
    try {
        const resultado = await republicaService.atualizar(
            req.params.id,
            req.responsavel.id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao atualizar república:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao atualizar república.'
        });
    }
}

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar
};
