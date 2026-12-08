const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

require('dotenv').config();

const pool = require('./config/database');

// Importação das rotas
const authRoutes = require('./routes/authRoutes');
const republicaRoutes = require('./routes/republicaRoutes');
const vagaRoutes = require('./routes/vagaRoutes');
const consultaVagaRoutes = require('./routes/consultaVagaRoutes');

// Importação dos middlewares
const notFoundMiddleware =
    require('./middlewares/notFoundMiddleware');

const errorMiddleware =
    require('./middlewares/errorMiddleware');

const app = express();

// Verifica a configuração da chave JWT
if (
    !process.env.JWT_SECRET ||
    process.env.JWT_SECRET.length < 64
) {
    throw new Error(
        'Configure uma chave JWT_SECRET segura no .env.'
    );
}

// Configuração do endereço do frontend
const FRONTEND_URL =
    process.env.FRONTEND_URL || 'http://localhost:5173';

// Configuração do CORS
app.use(cors({
    origin: FRONTEND_URL,
    credentials: true
}));

// Configuração do JSON
app.use(express.json({
    limit: '100kb'
}));

// Configuração dos cookies
app.use(cookieParser());

// Proteção de operações contra origens não autorizadas
app.use((req, res, next) => {

    const metodosSeguros = ['GET', 'HEAD', 'OPTIONS'];
    const origem = req.get('Origin');

    if (
        !metodosSeguros.includes(req.method) &&
        origem &&
        origem !== FRONTEND_URL
    ) {
        return res.status(403).json({
            mensagem: 'Origem da requisição não autorizada.'
        });
    }

    next();
});

// Rotas da API
app.use('/api/auth', authRoutes);
app.use('/api/republicas', republicaRoutes);
app.use('/api/vagas', vagaRoutes);
app.use('/api/publico/vagas', consultaVagaRoutes);

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API República Conecta funcionando!'
    });
});

// Verificação da conexão com o banco
app.get('/health/database', async (req, res) => {
    try {

        await pool.query('SELECT 1');

        return res.json({
            mensagem: 'Conexão com PostgreSQL realizada com sucesso!'
        });

    } catch (error) {

        console.error(
            'Erro na conexão com o banco:',
            error.code || error.name
        );

        return res.status(500).json({
            mensagem: 'Erro na conexão com o banco de dados.'
        });
    }
});

// Tratamento de rotas inexistentes
app.use(notFoundMiddleware);

// Tratamento global de erros
app.use(errorMiddleware);

// Configuração da porta
const PORT = process.env.PORT || 3000;

// Inicialização do servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
