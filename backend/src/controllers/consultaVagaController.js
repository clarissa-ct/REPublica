const consultaVagaService =
    require('../services/consultaVagaService');

// Listar, pesquisar e filtrar vagas
async function listar(req, res, next) {

    try {

        const resultado =
            await consultaVagaService.listar(req.query);

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        next(error);
    }
}

// Consultar detalhes da vaga
async function buscarPorId(req, res, next) {

    try {

        const resultado =
            await consultaVagaService.buscarPorId(
                req.params.id
            );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        next(error);
    }
}

module.exports = {
    listar,
    buscarPorId
};
