const pool = require('../config/database');

// Listar, pesquisar, filtrar e ordenar vagas
async function listar(filtros) {

    const parametros = [];

    const condicoes = [
        "v.situacao = 'disponivel'"
    ];

    // Adiciona parâmetros à consulta SQL
    function adicionarParametro(valor) {
        parametros.push(valor);
        return `$${parametros.length}`;
    }

    // Pesquisa por nome da república ou localização
    if (filtros.pesquisa) {

        const p = adicionarParametro(filtros.pesquisa);

        condicoes.push(`
            (
                STRPOS(LOWER(r.nome), LOWER(${p}::text)) > 0
                OR STRPOS(LOWER(v.bairro), LOWER(${p}::text)) > 0
                OR STRPOS(
                    LOWER(COALESCE(v.endereco, '')),
                    LOWER(${p}::text)
                ) > 0
            )
        `);
    }

    // Filtrar por bairro
    if (filtros.bairro) {

        const p = adicionarParametro(filtros.bairro);

        condicoes.push(
            `LOWER(v.bairro) = LOWER(${p}::text)`
        );
    }

    // Filtrar por valor mínimo
    if (filtros.valor_min !== undefined) {

        const p = adicionarParametro(filtros.valor_min);

        condicoes.push(
            `v.valor >= ${p}::numeric`
        );
    }

    // Filtrar por valor máximo
    if (filtros.valor_max !== undefined) {

        const p = adicionarParametro(filtros.valor_max);

        condicoes.push(
            `v.valor <= ${p}::numeric`
        );
    }

    // Filtrar por características
    if (filtros.caracteristicas.length > 0) {

        const p = adicionarParametro(
            filtros.caracteristicas
        );

        condicoes.push(`
            ARRAY(
                SELECT LOWER(c)
                FROM UNNEST(v.caracteristicas) AS t(c)
            )
            @>
            ARRAY(
                SELECT LOWER(c)
                FROM UNNEST(${p}::text[]) AS t(c)
            )
        `);
    }

    // Ordenação dos resultados
    let ordenacao = 'v.created_at DESC, v.id DESC';

    if (filtros.ordenacao === 'menor_valor') {
        ordenacao = 'v.valor ASC, v.id ASC';
    }

    // Montagem da consulta
    const sql = `
        SELECT
            v.id,
            v.republica_id,
            r.nome AS republica_nome,
            v.valor,
            v.quantidade,
            v.bairro,
            v.descricao,
            v.caracteristicas,
            v.situacao,
            v.created_at,
            v.updated_at
        FROM vagas v
        INNER JOIN republicas r
            ON r.id = v.republica_id
        WHERE ${condicoes.join(' AND ')}
        ORDER BY ${ordenacao}
    `;

    const resultado = await pool.query(
        sql,
        parametros
    );

    return resultado.rows;
}

// Consultar detalhes de uma vaga disponível
async function buscarPorId(id) {

    const resultado = await pool.query(
        `SELECT
            v.id,
            v.republica_id,
            r.nome AS republica_nome,
            r.descricao AS republica_descricao,
            r.caracteristicas AS republica_caracteristicas,
            r.regras AS republica_regras,
            v.valor,
            v.quantidade,
            v.bairro,
            v.endereco,
            v.descricao,
            v.caracteristicas,
            v.regras,
            v.contato,
            v.situacao,
            v.created_at,
            v.updated_at
         FROM vagas v
         INNER JOIN republicas r
            ON r.id = v.republica_id
         WHERE v.id = $1
           AND v.situacao = 'disponivel'`,
        [id]
    );

    return resultado.rows[0];
}

module.exports = {
    listar,
    buscarPorId
};
