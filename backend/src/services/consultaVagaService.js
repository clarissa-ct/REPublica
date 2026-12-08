const consultaVagaModel =
    require('../models/consultaVagaModel');

// Validar identificador da vaga
function idValido(id) {
    return (
        typeof id === 'string' &&
        /^\d+$/.test(id) &&
        Number.isInteger(Number(id)) &&
        Number(id) > 0 &&
        Number(id) <= 2147483647
    );
}

// Validar valor monetário dos filtros
function valorValido(valor) {
    return (
        typeof valor === 'string' &&
        /^\d{1,8}(\.\d{1,2})?$/.test(valor) &&
        Number(valor) >= 0
    );
}

// Validar filtros da consulta
function validarFiltros(query) {

    let {
        pesquisa,
        bairro,
        valor_min,
        valor_max,
        caracteristicas,
        ordenacao
    } = query || {};

    // Validação da pesquisa
    if (
        pesquisa !== undefined &&
        (
            typeof pesquisa !== 'string' ||
            pesquisa.length > 150
        )
    ) {
        return {
            erro: 'A pesquisa deve possuir até 150 caracteres.'
        };
    }

    // Validação do bairro
    if (
        bairro !== undefined &&
        (
            typeof bairro !== 'string' ||
            bairro.length > 100
        )
    ) {
        return {
            erro: 'O bairro informado é inválido.'
        };
    }

    // Validação do valor mínimo
    if (
        valor_min !== undefined &&
        !valorValido(valor_min)
    ) {
        return {
            erro: 'Informe um valor mínimo válido.'
        };
    }

    // Validação do valor máximo
    if (
        valor_max !== undefined &&
        !valorValido(valor_max)
    ) {
        return {
            erro: 'Informe um valor máximo válido.'
        };
    }

    // Verifica a faixa de valores
    if (
        valor_min !== undefined &&
        valor_max !== undefined &&
        Number(valor_min) > Number(valor_max)
    ) {
        return {
            erro: 'O valor mínimo não pode ser maior que o valor máximo.'
        };
    }

    // Padronização das características
    if (caracteristicas === undefined) {
        caracteristicas = [];
    }

    if (typeof caracteristicas === 'string') {
        caracteristicas = [caracteristicas];
    }

    // Validação das características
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
            erro: 'Informe características válidas.'
        };
    }

    // Ordenação padrão
    if (ordenacao === undefined) {
        ordenacao = 'mais_recente';
    }

    // Validação da ordenação
    if (
        !['menor_valor', 'mais_recente']
            .includes(ordenacao)
    ) {
        return {
            erro: 'A ordenação deve ser menor_valor ou mais_recente.'
        };
    }

    return {
        filtros: {
            pesquisa: pesquisa?.trim(),
            bairro: bairro?.trim(),
            valor_min,
            valor_max,
            caracteristicas: [
                ...new Set(
                    caracteristicas.map(item =>
                        item.trim()
                    )
                )
            ],
            ordenacao
        }
    };
}

// Listagem pública de vagas
async function listar(query) {

    const validacao = validarFiltros(query);

    if (validacao.erro) {
        return {
            status: 400,
            mensagem: validacao.erro
        };
    }

    const vagas = await consultaVagaModel.listar(
        validacao.filtros
    );

    return {
        status: 200,
        total: vagas.length,
        vagas
    };
}

// Consultar detalhes de uma vaga
async function buscarPorId(id) {

    if (!idValido(id)) {
        return {
            status: 400,
            mensagem: 'Identificador da vaga inválido.'
        };
    }

    const vaga = await consultaVagaModel.buscarPorId(
        Number(id)
    );

    if (!vaga) {
        return {
            status: 404,
            mensagem: 'Vaga não encontrada ou indisponível.'
        };
    }

    return {
        status: 200,
        vaga
    };
}

module.exports = {
    listar,
    buscarPorId
};
