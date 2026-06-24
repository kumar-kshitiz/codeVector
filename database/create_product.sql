CREATE TABLE IF NOT EXISTS products(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_name VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    price INTEGER NOT NULL,
    storage VARCHAR(255) NOT NULL,
    ram VARCHAR(255) NOT NULL,
    camera VARCHAR(255) NOT NULL,
    discount NUMERIC(10,2) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);