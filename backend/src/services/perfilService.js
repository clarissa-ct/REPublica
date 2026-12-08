const responsavelModel = require('../models/responsavelModel');

async function atualizar(id, dados) {

    let { nome, email, telefone } = dados || {};

    // Validação dos campos obrigatórios
    if (
        typeof nome !== 'string' ||
        typeof email !== 'string' ||
        typeof telefone !== 'string' ||
        !nome.trim() ||
        !email.trim() ||
        !telefone.trim()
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

    // Verifica se o e-mail pertence a outra conta
    const responsavelExistente =
        await responsavelModel.buscarPorEmail(email);

    if (
        responsavelExistente &&
        responsavelExistente.id !== id
    ) {
        return {
            status: 409,
            mensagem: 'Este e-mail já está sendo utilizado.'
        };
    }

    try {
        const responsavel = await responsavelModel.atualizar(
            id,
            nome,
            email,
            telefone
        );

        if (!responsavel) {
            return {
                status: 401,
                mensagem: 'Responsável não encontrado.'
            };
        }

        return {
            status: 200,
            mensagem: 'Perfil atualizado com sucesso!',
            responsavel
        };

    } catch (error) {
        if (error.code === '23505') {
            return {
                status: 409,
                mensagem: 'Este e-mail já está sendo utilizado.'
            };
        }

        throw error;
    }
}

module.exports = {
    atualizar
};
