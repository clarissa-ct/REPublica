const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const path = require('node:path');
const fs = require('node:fs');
const helmet = require('helmet');

require('dotenv').config();

const pool = require('./config/database');

// Importação das rotas
const authRoutes = require('./routes/authRoutes');
const republicaRoutes = require('./routes/republicaRoutes');
const vagaRoutes = require('./routes/vagaRoutes');
const consultaVagaRoutes = require('./routes/consultaVagaRoutes');
const enderecoRoutes = require('./routes/enderecoRoutes');

// Importação dos middlewares
const notFoundMiddleware =
    require('./middlewares/notFoundMiddleware');

const errorMiddleware =
    require('./middlewares/errorMiddleware');

const app = express();

// Configuração do proxy em produção
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Remove a identificação do Express nos cabeçalhos
app.disable('x-powered-by');

// Configuração dos cabeçalhos de segurança
const emProducao = process.env.NODE_ENV === 'production';

app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            upgradeInsecureRequests: emProducao ? [] : null
        }
    },
    strictTransportSecurity: emProducao
        ? {
            maxAge: 31536000,
            includeSubDomains: false
        }
        : false
}));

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
app.use('/api/enderecos', enderecoRoutes);

// Rota inicial
// Configuração da entrega do frontend
const SERVIR_FRONTEND =
    process.env.SERVIR_FRONTEND === 'true';

// Rota inicial no modo exclusivo da API
if (!SERVIR_FRONTEND) {
    app.get('/', (req, res) => {
        res.json({
            mensagem: 'API República Conecta funcionando!'
        });
    });
}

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

// Disponibilização do frontend compilado
if (SERVIR_FRONTEND) {

    const frontendDist = path.resolve(
        __dirname,
        '../../frontend/dist'
    );

    const indexFrontend = path.join(
        frontendDist,
        'index.html'
    );

    if (!fs.existsSync(indexFrontend)) {
        throw new Error(
            'Frontend não compilado. Execute npm run build na pasta frontend.'
        );
    }

    // Preserva o tratamento de rotas inexistentes da API
    app.use('/api', notFoundMiddleware);
    app.use('/health', notFoundMiddleware);

    // Disponibiliza os arquivos estáticos do React
    app.use(express.static(frontendDist));

    // Permite a navegação pelo React Router
    app.get('/{*caminho}', (req, res, next) => {

        if (
            !req.accepts('html') ||
            /^\/assets(?:\/|$)/i.test(req.path) ||
            path.extname(req.path)
        ) {
            return next();
        }

        return res.sendFile(indexFrontend);
    });
}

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
