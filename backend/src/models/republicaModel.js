const pool = require('../config/database');

// Cadastrar uma república
async function cadastrar(responsavelId, dados) {
    const resultado = await pool.query(
        `INSERT INTO republicas (
            responsavel_id,
            nome,
            bairro,
            endereco,
            descricao,
            caracteristicas,
            regras
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [
            responsavelId,
            dados.nome,
            dados.bairro,
            dados.endereco,
            dados.descricao,
            dados.caracteristicas,
            dados.regras
        ]
    );

    return resultado.rows[0];
}

// Listar as repúblicas do responsável
async function listarPorResponsavel(responsavelId) {
    const resultado = await pool.query(
        `SELECT *
         FROM republicas
         WHERE responsavel_id = $1
         ORDER BY nome ASC, id ASC`,
        [responsavelId]
    );

    return resultado.rows;
}

// Buscar uma república específica do responsável
async function buscarPorId(id, responsavelId) {
    const resultado = await pool.query(
        `SELECT *
         FROM republicas
         WHERE id = $1
           AND responsavel_id = $2`,
        [id, responsavelId]
    );

    return resultado.rows[0];
}

// Atualizar uma república
async function atualizar(id, responsavelId, dados) {
    const resultado = await pool.query(
        `UPDATE republicas
         SET nome = $1,
             bairro = $2,
             endereco = $3,
             descricao = $4,
             caracteristicas = $5,
             regras = $6
         WHERE id = $7
           AND responsavel_id = $8
         RETURNING *`,
        [
            dados.nome,
            dados.bairro,
            dados.endereco,
            dados.descricao,
            dados.caracteristicas,
            dados.regras,
            id,
            responsavelId
        ]
    );

    return resultado.rows[0];
}

module.exports = {
    cadastrar,
    listarPorResponsavel,
    buscarPorId,
    atualizar
};
