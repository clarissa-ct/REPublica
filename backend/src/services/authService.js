const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const responsavelModel = require('../models/responsavelModel');

async function cadastrar(dados) {
    let { nome, email, telefone, senha } = dados || {};

    // Validação dos campos obrigatórios
    if (
        typeof nome !== 'string' ||
        typeof email !== 'string' ||
        typeof telefone !== 'string' ||
        typeof senha !== 'string' ||
        !nome.trim() ||
        !email.trim() ||
        !telefone.trim() ||
        !senha.trim()
    ) {
        return {
            status: 400,
            mensagem: 'Todos os campos são obrigatórios.'
        };
    }

    // Padronização dos dados
    nome = nome.trim();
    email = email.trim().toLowerCase();
    telefone = telefone.trim();

    // Validação do nome
    if (nome.length > 150) {
        return {
            status: 400,
            mensagem: 'O nome deve possuir até 150 caracteres.'
        };
    }

    // Validação do e-mail
    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailValido.test(email) || email.length > 255) {
        return {
            status: 400,
            mensagem: 'Informe um e-mail válido.'
        };
    }

    // Validação do telefone
    const numerosTelefone = telefone.replace(/\D/g, '');

    if (
        !/^\+?[\d\s()-]+$/.test(telefone) ||
        numerosTelefone.length < 10 ||
        numerosTelefone.length > 15 ||
        telefone.length > 20
    ) {
        return {
            status: 400,
            mensagem: 'Informe um telefone válido.'
        };
    }

    // Validação da senha
    if (senha.length < 8 || Buffer.byteLength(senha, 'utf8') > 72) {
        return {
            status: 400,
            mensagem: 'A senha deve possuir no mínimo 8 caracteres e no máximo 72 bytes.'
        };
    }

    // Verifica se o e-mail já está cadastrado
    const responsavelExistente =
        await responsavelModel.buscarPorEmail(email);

    if (responsavelExistente) {
        return {
            status: 409,
            mensagem: 'Este e-mail já está cadastrado.'
        };
    }

    // Gera o hash da senha
    const senhaHash = await bcrypt.hash(senha, 12);

    // Realiza o cadastro
    try {
        const responsavel = await responsavelModel.cadastrar(
            nome,
            email,
            telefone,
            senhaHash
        );

        return {
            status: 201,
            mensagem: 'Responsável cadastrado com sucesso!',
            responsavel
        };

    } catch (error) {
        if (error.code === '23505') {
            return {
                status: 409,
                mensagem: 'Este e-mail já está cadastrado.'
            };
        }

        throw error;
    }
}

async function login(dados) {
    let { email, senha } = dados || {};

    // Validação dos campos obrigatórios
    if (
        typeof email !== 'string' ||
        typeof senha !== 'string' ||
        !email.trim() ||
        !senha.trim()
    ) {
        return {
            status: 400,
            mensagem: 'E-mail e senha são obrigatórios.'
        };
    }

    email = email.trim().toLowerCase();

    if (
        email.length > 255 ||
        Buffer.byteLength(senha, 'utf8') > 72
    ) {
        return {
            status: 400,
            mensagem: 'Dados de acesso inválidos.'
        };
    }

    // Busca o responsável pelo e-mail
    const responsavel =
        await responsavelModel.buscarPorEmail(email);

    if (!responsavel) {
        return {
            status: 401,
            mensagem: 'E-mail ou senha inválidos.'
        };
    }

    // Verifica a senha
    const senhaValida = await bcrypt.compare(
        senha,
        responsavel.senha_hash
    );

    if (!senhaValida) {
        return {
            status: 401,
            mensagem: 'E-mail ou senha inválidos.'
        };
    }

    // Gera o token de autenticação
    const token = jwt.sign(
        { id: responsavel.id },
        process.env.JWT_SECRET,
        {
            algorithm: 'HS256',
            expiresIn: '1h'
        }
    );

    return {
        status: 200,
        mensagem: 'Login realizado com sucesso!',
        token,
        responsavel: {
            id: responsavel.id,
            nome: responsavel.nome,
            email: responsavel.email,
            telefone: responsavel.telefone
        }
    };
}

module.exports = {
    cadastrar,
    login
};
