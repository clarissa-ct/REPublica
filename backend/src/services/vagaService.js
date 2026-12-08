const vagaModel = require('../models/vagaModel');

// Validar identificadores e números inteiros positivos
function inteiroPositivo(valor) {
    return (
        (
            typeof valor === 'number' ||
            (
                typeof valor === 'string' &&
                /^\d+$/.test(valor)
            )
        ) &&
        Number.isInteger(Number(valor)) &&
        Number(valor) > 0 &&
        Number(valor) <= 2147483647
    );
}

// Validar dados da vaga
function validarDados(dados) {
    let {
        republica_id,
        valor,
        quantidade,
        bairro,
        endereco,
        descricao,
        caracteristicas,
        regras,
        contato
    } = dados || {};

    // Validação da república
    if (!inteiroPositivo(republica_id)) {
        return {
            erro: 'Selecione uma república válida.'
        };
    }

    // Validação do valor monetário
    if (
        !['number', 'string'].includes(typeof valor) ||
        !/^\d{1,8}(\.\d{1,2})?$/.test(String(valor)) ||
        Number(valor) <= 0
    ) {
        return {
            erro: 'Informe um valor maior que zero, com até duas casas decimais.'
        };
    }

    // Validação da quantidade
    if (!inteiroPositivo(quantidade)) {
        return {
            erro: 'A quantidade deve ser um número inteiro maior que zero.'
        };
    }

    // Campos obrigatórios
    if (
        typeof bairro !== 'string' ||
        typeof descricao !== 'string' ||
        typeof contato !== 'string' ||
        !bairro.trim() ||
        !descricao.trim() ||
        !contato.trim()
    ) {
        return {
            erro: 'Bairro, descrição e contato são obrigatórios.'
        };
    }

    bairro = bairro.trim();
    descricao = descricao.trim();
    contato = contato.trim();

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

    // Validação do contato
    const emailValido =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contato);

    const numerosTelefone = contato.replace(/\D/g, '');

    const telefoneValido =
        /^\+?[\d\s()-]+$/.test(contato) &&
        numerosTelefone.length >= 10 &&
        numerosTelefone.length <= 15;

    if (
        contato.length > 255 ||
        (!emailValido && !telefoneValido)
    ) {
        return {
            erro: 'Informe um telefone ou e-mail de contato válido.'
        };
    }

    return {
        dados: {
            republica_id: Number(republica_id),
            valor: String(valor),
            quantidade: Number(quantidade),
            bairro,
            endereco: endereco?.trim() || null,
            descricao,
            caracteristicas: [
                ...new Set(
                    caracteristicas.map(item => item.trim())
                )
            ],
            regras: regras?.trim() || null,
            contato
        }
    };
}

// Cadastrar vaga
async function cadastrar(responsavelId, dados) {
    const validacao = validarDados(dados);

    if (validacao.erro) {
        return {
            status: 400,
            mensagem: validacao.erro
        };
    }

    const vaga = await vagaModel.cadastrar(
        responsavelId,
        validacao.dados
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'República não encontrada.'
        };
    }

    return {
        status: 201,
        mensagem: 'Vaga cadastrada com sucesso!',
        vaga
    };
}

// Listar as próprias vagas
async function listar(responsavelId) {
    const vagas = await vagaModel.listarPorResponsavel(
        responsavelId
    );

    return {
        status: 200,
        vagas
    };
}

// Consultar uma vaga
async function buscarPorId(id, responsavelId) {
    if (!inteiroPositivo(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da vaga inválido.'
        };
    }

    const vaga = await vagaModel.buscarPorId(
        Number(id),
        responsavelId
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'Vaga não encontrada.'
        };
    }

    return {
        status: 200,
        vaga
    };
}

// Atualizar vaga
async function atualizar(id, responsavelId, dados) {
    if (!inteiroPositivo(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da vaga inválido.'
        };
    }

    const validacao = validarDados(dados);

    if (validacao.erro) {
        return {
            status: 400,
            mensagem: validacao.erro
        };
    }

    const vaga = await vagaModel.atualizar(
        Number(id),
        responsavelId,
        validacao.dados
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'Vaga ou república não encontrada.'
        };
    }

    return {
        status: 200,
        mensagem: 'Vaga atualizada com sucesso!',
        vaga
    };
}

// Alterar disponibilidade
async function alterarSituacao(
    id,
    responsavelId,
    dados
) {
    if (!inteiroPositivo(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da vaga inválido.'
        };
    }

    const { situacao } = dados || {};

    if (!['disponivel', 'ocupada'].includes(situacao)) {
        return {
            status: 400,
            mensagem: 'A situação deve ser disponivel ou ocupada.'
        };
    }

    const vaga = await vagaModel.alterarSituacao(
        Number(id),
        responsavelId,
        situacao
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'Vaga não encontrada.'
        };
    }

    return {
        status: 200,
        mensagem: 'Disponibilidade atualizada com sucesso!',
        vaga
    };
}

// Excluir vaga
async function excluir(id, responsavelId) {
    if (!inteiroPositivo(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da vaga inválido.'
        };
    }

    const vaga = await vagaModel.excluir(
        Number(id),
        responsavelId
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'Vaga não encontrada.'
        };
    }

    return {
        status: 200,
        mensagem: 'Vaga excluída com sucesso!'
    };
}

module.exports = {
    cadastrar,
    listar,
    buscarPorId,
    atualizar,
    alterarSituacao,
    excluir
};
