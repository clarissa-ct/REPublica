const authService = require('../services/authService');

async function cadastrar(req, res) {
    try {
        const resultado = await authService.cadastrar(req.body);

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error('Erro ao cadastrar responsável:', error.code || error.name);

        return res.status(500).json({
            mensagem: 'Erro interno ao cadastrar responsável.'
        });
    }
}

module.exports = {
    cadastrar
};
