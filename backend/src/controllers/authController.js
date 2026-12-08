const authService = require('../services/authService');
const responsavelModel = require('../models/responsavelModel');

// Configurações do cookie de autenticação
const cookieOptions = {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/'
};

// Cadastro
async function cadastrar(req, res) {
    try {
        const resultado = await authService.cadastrar(req.body);

        const { status, ...resposta } = resultado;

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao cadastrar responsável:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao cadastrar responsável.'
        });
    }
}

// Login
async function login(req, res) {
    try {
        const resultado = await authService.login(req.body);

        const { status, token, ...resposta } = resultado;

        if (status === 200 && token) {
            res.cookie('token', token, {
                ...cookieOptions,
                maxAge: 60 * 60 * 1000
            });
        }

        return res.status(status).json(resposta);

    } catch (error) {
        console.error(
            'Erro ao realizar login:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro interno ao realizar login.'
        });
    }
}

// Logout
function logout(req, res) {

    res.clearCookie('token', cookieOptions);

    return res.status(200).json({
        mensagem: 'Logout realizado com sucesso!'
    });
}

// Consulta do responsável autenticado
async function verificarAutenticacao(req, res) {
    try {
        const responsavel =
            await responsavelModel.buscarPorId(
                req.responsavel.id
            );

        if (!responsavel) {
            return res.status(401).json({
                mensagem: 'Responsável não encontrado.'
            });
        }

        return res.status(200).json({
            autenticado: true,
            responsavel
        });

    } catch (error) {
        console.error(
            'Erro ao verificar autenticação:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro ao verificar autenticação.'
        });
    }
}

module.exports = {
    cadastrar,
    login,
    logout,
    verificarAutenticacao
};
