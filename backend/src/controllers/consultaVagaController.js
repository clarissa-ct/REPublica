const consultaVagaService =
    require('../services/consultaVagaService');

// Listar, pesquisar e filtrar vagas
async function listar(req, res) {

    try {

        const resultado =
            await consultaVagaService.listar(req.query);

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        console.error(
            'Erro ao consultar vagas públicas:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao consultar vagas.'
        });
    }
}

// Consultar detalhes da vaga
async function buscarPorId(req, res) {

    try {

        const resultado =
            await consultaVagaService.buscarPorId(
                req.params.id
            );

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {

        console.error(
            'Erro ao consultar detalhes da vaga:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao consultar detalhes da vaga.'
        });
    }
}

module.exports = {
    listar,
    buscarPorId
};
