const pool = require('../config/database');

async function buscarPorEmail(email) {
    const resultado = await pool.query(
        'SELECT * FROM responsaveis WHERE email = $1',
        [email]
    );

    return resultado.rows[0];
}

async function buscarPorId(id) {
    const resultado = await pool.query(
        `SELECT id, nome, email, telefone,
                created_at, updated_at
         FROM responsaveis
         WHERE id = $1`,
        [id]
    );

    return resultado.rows[0];
}

async function cadastrar(nome, email, telefone, senhaHash) {
    const resultado = await pool.query(
        `INSERT INTO responsaveis
            (nome, email, telefone, senha_hash)
         VALUES ($1, $2, $3, $4)
         RETURNING id, nome, email, telefone, created_at`,
        [nome, email, telefone, senhaHash]
    );

    return resultado.rows[0];
}

async function atualizar(id, nome, email, telefone) {
    const resultado = await pool.query(
        `UPDATE responsaveis
         SET nome = $1,
             email = $2,
             telefone = $3
         WHERE id = $4
         RETURNING id, nome, email, telefone,
                   created_at, updated_at`,
        [nome, email, telefone, id]
    );

    return resultado.rows[0];
}

module.exports = {
    buscarPorEmail,
    buscarPorId,
    cadastrar,
    atualizar
};
