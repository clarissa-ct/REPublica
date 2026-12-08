const express = require('express');
const cors = require('cors');
require('dotenv').config();

const pool = require('./config/database');
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rotas da API
app.use('/api/auth', authRoutes);

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API República Conecta funcionando!'
    });
});

// Rota para verificar a conexão com o banco
app.get('/health/database', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.json({
            mensagem: 'Conexão com PostgreSQL realizada com sucesso!'
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            mensagem: 'Erro na conexão com o banco de dados.'
        });
    }
});

// Configuração da porta
const PORT = process.env.PORT || 3000;

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
