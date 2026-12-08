const perfilService = require('../services/perfilService');

async function atualizar(req, res, next) {

    try {

        const id = req.responsavel.id;

        const resultado = await perfilService.atualizar(
            id,
            req.body
        );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        next(error);
    }
}

module.exports = {
    atualizar
};
