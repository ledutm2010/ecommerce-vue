-- ==========================================
-- BANCO DE DADOS E-COMMERCE
-- ==========================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ==========================================
-- TABELA DE USUÁRIOS
-- ==========================================

CREATE TABLE IF NOT EXISTS users (

    id UUID PRIMARY KEY
        DEFAULT uuid_generate_v4(),

    name VARCHAR(150)
        NOT NULL,

    email VARCHAR(255)
        NOT NULL
        UNIQUE,

    password VARCHAR(255)
        NOT NULL,

    role VARCHAR(20)
        NOT NULL
        DEFAULT 'USER'
        CHECK (role IN ('ADMIN', 'USER')),

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA DE CATEGORIAS
-- ==========================================

CREATE TABLE IF NOT EXISTS categories (

    id UUID PRIMARY KEY
        DEFAULT uuid_generate_v4(),

    name VARCHAR(100)
        NOT NULL
        UNIQUE,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP
);

-- ==========================================
-- TABELA DE PRODUTOS
-- ==========================================

CREATE TABLE IF NOT EXISTS products (

    id UUID PRIMARY KEY
        DEFAULT uuid_generate_v4(),

    name VARCHAR(150)
        NOT NULL,

    price NUMERIC(10,2)
        NOT NULL
        CHECK (price > 0),

    stock INTEGER
        NOT NULL
        DEFAULT 0
        CHECK (stock >= 0),

    category_id UUID
        NOT NULL,

    created_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP
        NOT NULL
        DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_product_category
        FOREIGN KEY (category_id)
        REFERENCES categories(id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
);

-- ==========================================
-- ÍNDICES
-- ==========================================

CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email
ON users(email);

CREATE INDEX IF NOT EXISTS idx_users_role
ON users(role);

CREATE UNIQUE INDEX IF NOT EXISTS idx_categories_name
ON categories(name);

CREATE INDEX IF NOT EXISTS idx_products_name
ON products(name);

CREATE INDEX IF NOT EXISTS idx_products_category
ON products(category_id);