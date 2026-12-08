const { Pool } = require('pg');

require('dotenv').config();

const databaseUrl = process.env.DATABASE_URL?.trim();

// Impede que o ambiente de produção utilize o banco local
if (
    process.env.NODE_ENV === 'production' &&
    !databaseUrl
) {
    throw new Error(
        'Configure a variável DATABASE_URL no ambiente de produção.'
    );
}

let configuracao;

if (databaseUrl) {

    // Banco de dados na nuvem — Neon
    const url = new URL(databaseUrl);

    url.searchParams.set('sslmode', 'verify-full');

    configuracao = {
        connectionString: url.toString()
    };

} else {

    // Banco de dados local — PostgreSQL
    configuracao = {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME
    };
}

const pool = new Pool({
    ...configuracao,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 15000
});

// Tratamento de erros das conexões ociosas
pool.on('error', (error) => {
    console.error(
        'Erro inesperado na conexão com PostgreSQL:',
        error.code || error.name
    );
});

module.exports = pool;
