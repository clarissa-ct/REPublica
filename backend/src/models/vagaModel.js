const pool = require('../config/database');

// Cadastrar vaga
async function cadastrar(responsavelId, dados) {
    const resultado = await pool.query(
        `INSERT INTO vagas (
            republica_id,
            valor,
            quantidade,
            bairro,
            endereco,
            descricao,
            caracteristicas,
            regras,
            contato
        )
        SELECT
            r.id, $2, $3, $4, $5, $6, $7, $8, $9
        FROM republicas r
        WHERE r.id = $1
          AND r.responsavel_id = $10
        RETURNING *`,
        [
            dados.republica_id,
            dados.valor,
            dados.quantidade,
            dados.bairro,
            dados.endereco,
            dados.descricao,
            dados.caracteristicas,
            dados.regras,
            dados.contato,
            responsavelId
        ]
    );

    return resultado.rows[0];
}

// Listar as vagas do responsável
async function listarPorResponsavel(responsavelId) {
    const resultado = await pool.query(
        `SELECT
            v.*,
            r.nome AS republica_nome
         FROM vagas v
         INNER JOIN republicas r
            ON r.id = v.republica_id
         WHERE r.responsavel_id = $1
         ORDER BY v.created_at DESC, v.id DESC`,
        [responsavelId]
    );

    return resultado.rows;
}

// Consultar uma vaga específica
async function buscarPorId(id, responsavelId) {
    const resultado = await pool.query(
        `SELECT
            v.*,
            r.nome AS republica_nome
         FROM vagas v
         INNER JOIN republicas r
            ON r.id = v.republica_id
         WHERE v.id = $1
           AND r.responsavel_id = $2`,
        [id, responsavelId]
    );

    return resultado.rows[0];
}

// Atualizar vaga
async function atualizar(id, responsavelId, dados) {
    const resultado = await pool.query(
        `UPDATE vagas v
         SET republica_id = nova.id,
             valor = $2,
             quantidade = $3,
             bairro = $4,
             endereco = $5,
             descricao = $6,
             caracteristicas = $7,
             regras = $8,
             contato = $9
         FROM republicas atual, republicas nova
         WHERE v.id = $10
           AND v.republica_id = atual.id
           AND atual.responsavel_id = $11
           AND nova.id = $1
           AND nova.responsavel_id = $11
         RETURNING v.*`,
        [
            dados.republica_id,
            dados.valor,
            dados.quantidade,
            dados.bairro,
            dados.endereco,
            dados.descricao,
            dados.caracteristicas,
            dados.regras,
            dados.contato,
            id,
            responsavelId
        ]
    );

    return resultado.rows[0];
}

// Alterar disponibilidade
async function alterarSituacao(
    id,
    responsavelId,
    situacao
) {
    const resultado = await pool.query(
        `UPDATE vagas v
         SET situacao = $1
         FROM republicas r
         WHERE v.id = $2
           AND v.republica_id = r.id
           AND r.responsavel_id = $3
         RETURNING v.*`,
        [situacao, id, responsavelId]
    );

    return resultado.rows[0];
}

// Excluir vaga
async function excluir(id, responsavelId) {
    const resultado = await pool.query(
        `DELETE FROM vagas v
         USING republicas r
         WHERE v.id = $1
           AND v.republica_id = r.id
           AND r.responsavel_id = $2
         RETURNING v.id`,
        [id, responsavelId]
    );

    return resultado.rows[0];
}

module.exports = {
    cadastrar,
    listarPorResponsavel,
    buscarPorId,
    atualizar,
    alterarSituacao,
    excluir
};
