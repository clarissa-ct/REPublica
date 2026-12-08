# REPublica — República Conecta

Plataforma web para divulgação e busca de vagas em repúblicas universitárias de João Monlevade (MG). O sistema conecta estudantes que procuram moradia a responsáveis por repúblicas, centralizando informações sobre localização, preços, disponibilidade e contato.

Projeto acadêmico da disciplina de Sistemas Web (CSI477) da Universidade Federal de Ouro Preto (UFOP).

**Acesse a aplicação:** [republica-conecta.onrender.com](https://republica-conecta.onrender.com/)

> A aplicação está hospedada no plano gratuito do Render.

## Funcionalidades

### Estudantes

- Consultar vagas disponíveis sem necessidade de cadastro.
- Pesquisar por nome da república ou localização.
- Filtrar por bairro, faixa de preço e características.
- Ordenar por menor valor ou data de publicação.
- Visualizar detalhes, regras de convivência e informações de contato.

### Responsáveis por repúblicas

- Criar conta, realizar login e logout e atualizar o perfil.
- Cadastrar, consultar e editar repúblicas.
- Cadastrar, consultar, editar e excluir anúncios de vagas.
- Alterar a disponibilidade dos anúncios.
- Consultar endereço pelo CEP, utilizando a API ViaCEP.
- Acompanhar indicadores no painel administrativo.

## Telas do sistema

### Página inicial

![Página inicial do REPublica](docs/images/pagina-inicial.png)

### Consulta de vagas

![Listagem de vagas disponíveis](docs/images/vagas-disponiveis.png)

### Painel do responsável

![Painel com indicadores](docs/images/painel-responsavel.png)

### Gerenciamento

![Atalhos de gerenciamento de repúblicas, vagas e perfil](docs/images/gerenciamento.png)

## Tecnologias utilizadas

| Camada | Tecnologias |
| --- | --- |
| Frontend | React, Vite, React Router, JavaScript e CSS |
| Backend | Node.js e Express |
| Banco de dados | PostgreSQL |
| Autenticação | JWT, cookies HttpOnly e bcrypt |
| Segurança | Helmet, Express Rate Limit e validação de dados |
| API externa | ViaCEP |
| Infraestrutura | Render (aplicação) e Neon (PostgreSQL) |
| Versionamento | Git e GitHub |

## Estrutura do projeto

```text
REPublica/
├── backend/          # API REST, autenticação e regras de negócio
│   ├── src/
│   ├── .env.example
│   └── package.json
├── frontend/         # Interface web em React
│   ├── public/
│   ├── src/
│   └── package.json
├── database/
│   └── schema.sql    # Estrutura do banco de dados
├── docs/             # Entregáveis acadêmicos e imagens do README
│   └── images/
└── README.md
```

## Instalação e execução local

### 1. Pré-requisitos

- Git
- Node.js 24.x e npm
- PostgreSQL instalado e em execução
- pgAdmin (opcional, para gerenciamento do banco)

### 2. Clonar o repositório

```bash
git clone https://github.com/clarissa-ct/REPublica.git
cd REPublica
```

### 3. Configurar o banco de dados

Crie um banco PostgreSQL vazio chamado `republica_conecta`. No pgAdmin, abra a Query Tool desse banco, carregue o arquivo [`database/schema.sql`](database/schema.sql) e execute o script integralmente uma única vez.

Alternativamente, com o `psql` disponível no terminal, execute a partir da raiz do projeto:

```bash
psql -U postgres -c "CREATE DATABASE republica_conecta;"
psql -U postgres -d republica_conecta -v ON_ERROR_STOP=1 -f database/schema.sql
```

O script cria as tabelas `responsaveis`, `republicas` e `vagas`, seus relacionamentos, índices e triggers de atualização. Não é necessário cadastrar dados manualmente: utilize a interface após iniciar a aplicação.

### 4. Configurar o backend

Na raiz do projeto:

```bash
cd backend
npm ci
```

Copie `.env.example` para `.env`. No PowerShell:

```powershell
Copy-Item .env.example .env
```

No Linux/macOS:

```bash
cp .env.example .env
```

Gere uma chave segura para autenticação:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Edite `backend/.env` com as configurações locais:

```dotenv
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=SUA_SENHA_DO_POSTGRESQL
DB_NAME=republica_conecta
DATABASE_URL=
JWT_SECRET=COLE_A_CHAVE_GERADA_AQUI
FRONTEND_URL=http://localhost:5173
SERVIR_FRONTEND=false
```

Substitua a senha do PostgreSQL e a chave JWT pelos valores reais. A chave JWT deve conter pelo menos 64 caracteres. Para utilizar o banco local, mantenha `DATABASE_URL` vazio. Nunca versione o arquivo `.env` nem divulgue credenciais.

Inicie o backend:

```bash
npm run dev
```

- API: http://localhost:3000
- Verificação do banco: http://localhost:3000/health/database

### 5. Configurar o frontend

Em outro terminal, a partir da raiz do projeto:

```bash
cd frontend
npm ci
npm run dev
```

Acesse **http://localhost:5173**. O Vite encaminha as requisições `/api` para o backend na porta 3000. Mantenha os dois terminais em execução.

### 6. Verificar a compilação

Na pasta `frontend`:

```bash
npm run lint
npm run build
```

O build gera os arquivos de produção em `frontend/dist`.

## Implantação

Em produção, o Express disponibiliza a API e o frontend compilado no mesmo serviço Render, utilizando PostgreSQL no Neon. O ambiente exige `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, `SERVIR_FRONTEND=true` e `FRONTEND_URL` correspondente à URL pública do serviço. O schema deve ser aplicado previamente ao banco de produção.

Comandos utilizados na raiz do repositório:

```bash
# Build
npm ci --prefix backend && npm ci --include=dev --prefix frontend && npm run build --prefix frontend

# Start
npm start --prefix backend
```

## Entregáveis do projeto

A documentação acadêmica está organizada na pasta [`docs/`](docs/), de acordo com as etapas do trabalho. Os documentos são adicionados conforme a conclusão de cada etapa.

| Etapa | Conteúdo |
| --- | --- |
| 1 | Identificação do problema e proposta do projeto |
| 2 | Levantamento de requisitos |
| 3 | Planejamento da solução — diagramas e histórias de usuário |
| 4 | Implementação — código-fonte e estrutura do banco de dados |
| 5 | Avaliação da experiência do usuário (UX) — relatório de testes e melhorias |

O código-fonte da implementação está nas pastas [`backend/`](backend/), [`frontend/`](frontend/) e [`database/`](database/).

## Melhorias futuras

- Cadastro e gerenciamento de fotografias das repúblicas, com galeria nos detalhes das vagas.

## Autores

- **Clarissa Cesar Tomaz** — desenvolvimento backend e integrações.
- **Yuri Lima Ribeiro** — desenvolvimento frontend.

Universidade Federal de Ouro Preto — UFOP | Sistemas Web | 2026
