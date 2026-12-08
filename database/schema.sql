-- República Conecta
-- Estrutura inicial do banco de dados

BEGIN;

-- Tabela de responsáveis
CREATE TABLE responsaveis (
    id SERIAL PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    telefone VARCHAR(20) NOT NULL,
    senha_hash VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabela de repúblicas
CREATE TABLE republicas (
    id SERIAL PRIMARY KEY,
    responsavel_id INTEGER NOT NULL,
    nome VARCHAR(150) NOT NULL,
    bairro VARCHAR(100) NOT NULL,
    endereco VARCHAR(255),
    descricao TEXT NOT NULL,
    caracteristicas TEXT[] NOT NULL DEFAULT '{}',
    regras TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_republica_responsavel
        FOREIGN KEY (responsavel_id)
        REFERENCES responsaveis(id)
        ON DELETE RESTRICT
);

-- Tabela de vagas
CREATE TABLE vagas (
    id SERIAL PRIMARY KEY,
    republica_id INTEGER NOT NULL,
    valor NUMERIC(10,2) NOT NULL,
    quantidade INTEGER NOT NULL,
    bairro VARCHAR(100) NOT NULL,
    endereco VARCHAR(255),
    descricao TEXT NOT NULL,
    caracteristicas TEXT[] NOT NULL DEFAULT '{}',
    regras TEXT,
    contato VARCHAR(255) NOT NULL,
    situacao VARCHAR(15) NOT NULL DEFAULT 'disponivel',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT fk_vaga_republica
        FOREIGN KEY (republica_id)
        REFERENCES republicas(id)
        ON DELETE RESTRICT,

    CONSTRAINT chk_vaga_valor
        CHECK (valor > 0),

    CONSTRAINT chk_vaga_quantidade
        CHECK (quantidade > 0),

    CONSTRAINT chk_vaga_situacao
        CHECK (situacao IN ('disponivel', 'ocupada'))
);

-- Função para atualizar automaticamente a data de alteração
CREATE OR REPLACE FUNCTION atualizar_data()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Triggers de atualização
CREATE TRIGGER trg_responsaveis_updated_at
BEFORE UPDATE ON responsaveis
FOR EACH ROW
EXECUTE FUNCTION atualizar_data();

CREATE TRIGGER trg_republicas_updated_at
BEFORE UPDATE ON republicas
FOR EACH ROW
EXECUTE FUNCTION atualizar_data();

CREATE TRIGGER trg_vagas_updated_at
BEFORE UPDATE ON vagas
FOR EACH ROW
EXECUTE FUNCTION atualizar_data();

-- Índices para consultas
CREATE INDEX idx_republicas_responsavel
ON republicas(responsavel_id);

CREATE INDEX idx_vagas_republica
ON vagas(republica_id);

CREATE INDEX idx_vagas_situacao
ON vagas(situacao);

CREATE INDEX idx_vagas_valor
ON vagas(valor);

CREATE INDEX idx_vagas_bairro
ON vagas(bairro);

COMMIT;
