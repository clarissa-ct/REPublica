const republicaModel = require('../models/republicaModel');

// Validação dos dados da república
function validarDados(dados) {
    let {
        nome,
        bairro,
        endereco,
        descricao,
        caracteristicas,
        regras
    } = dados || {};

    // Campos obrigatórios
    if (
        typeof nome !== 'string' ||
        typeof bairro !== 'string' ||
        typeof descricao !== 'string' ||
        !nome.trim() ||
        !bairro.trim() ||
        !descricao.trim()
    ) {
        return {
            erro: 'Nome, bairro e descrição são obrigatórios.'
        };
    }

    nome = nome.trim();
    bairro = bairro.trim();
    descricao = descricao.trim();

    // Validação do nome
    if (nome.length > 150) {
        return {
            erro: 'O nome deve possuir até 150 caracteres.'
        };
    }

    // Validação do bairro
    if (bairro.length > 100) {
        return {
            erro: 'O bairro deve possuir até 100 caracteres.'
        };
    }

    // Validação do endereço
    if (
        endereco != null &&
        (
            typeof endereco !== 'string' ||
            endereco.trim().length > 255
        )
    ) {
        return {
            erro: 'O endereço deve possuir até 255 caracteres.'
        };
    }

    // Validação das características
    if (caracteristicas === undefined) {
        caracteristicas = [];
    }

    if (
        !Array.isArray(caracteristicas) ||
        caracteristicas.length > 20 ||
        caracteristicas.some(item =>
            typeof item !== 'string' ||
            !item.trim() ||
            item.length > 100
        )
    ) {
        return {
            erro: 'Informe até 20 características, com no máximo 100 caracteres cada.'
        };
    }

    // Validação das regras
    if (
        regras != null &&
        typeof regras !== 'string'
    ) {
        return {
            erro: 'As regras devem ser informadas em formato de texto.'
        };
    }

    // Retorna os dados padronizados
    return {
        dados: {
            nome,
            bairro,
            endereco: endereco?.trim() || null,
            descricao,
            caracteristicas: [
                ...new Set(
                    caracteristicas.map(item => item.trim())
                )
            ],
            regras: regras?.trim() || null
        }
    };
}

// Validação do identificador
function idValido(id) {
    return (
        typeof id === 'string' &&
        /^\d+$/.test(id) &&
        Number.isInteger(Number(id)) &&
        Number(id) > 0 &&
        Number(id) <= 2147483647
    );
}

// Cadastrar república
async function cadastrar(responsavelId, dados) {
    const validacao = validarDados(dados);

    if (validacao.erro) {
        return {
            status: 400,
            mensagem: validacao.erro
        };
    }

    const republica = await republicaModel.cadastrar(
        responsavelId,
        validacao.dados
    );

    return {
        status: 201,
        mensagem: 'República cadastrada com sucesso!',
        republica
    };
}

// Listar as próprias repúblicas
async function listar(responsavelId) {
    const republicas =
        await republicaModel.listarPorResponsavel(
            responsavelId
        );

    return {
        status: 200,
        republicas
    };
}

// Consultar uma república
async function buscarPorId(id, responsavelId) {
    if (!idValido(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da república inválido.'
        };
    }

    const republica = await republicaModel.buscarPorId(
        Number(id),
        responsavelId
    );

    if (!republica) {
        return {
            status: 404,
            mensagem: 'República não encontrada.'
        };
    }

    return {
        status: 200,
        republica
    };
}

// Atualizar república
async function atualizar(id, responsavelId, dados) {
    if (!idValido(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da república inválido.'
        };
    }

    const validacao = validarDados(dados);

    if (validacao.erro) {
        return {
            status: 400,
            mensagem: validacao.erro
        };
    }

    const republica = await republicaModel.atualizar(
        Number(id),
        responsavelId,
        validacao.dados
    );

    if (!republica) {
        return {
            status: 404,
            mensagem: 'República não encontrada.'
        };
    }

    return {
        status: 200,
        mensagem: 'República atualizada com sucesso!',
        republica
    };
}

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar
};
