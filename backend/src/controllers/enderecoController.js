const enderecoService = require('../services/enderecoService');

// Consulta de endereço por CEP
async function consultarCep(req, res, next) {

    try {

        const { cep } = req.params;

        const resultado =
            await enderecoService.consultarCep(cep);

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        next(error);
    }
}

module.exports = {
    consultarCep
};
