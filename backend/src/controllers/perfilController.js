const perfilService = require('../services/perfilService');

async function atualizar(req, res) {

    try {
        const id = req.responsavel.id;

        const resultado = await perfilService.atualizar(
            id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        console.error(
            'Erro ao atualizar perfil:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao atualizar perfil.'
        });
    }
}

module.exports = {
    atualizar
};
