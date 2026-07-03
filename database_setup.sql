
-- Run this script in PostgreSQL after creating the database

-- Create ENUM types
CREATE TYPE employee_status AS ENUM ('active', 'inactive');
CREATE TYPE asset_status AS ENUM ('in_stock', 'issued', 'scrapped', 'maintenance');
CREATE TYPE transaction_type AS ENUM ('issue', 'return', 'scrap', 'maintenance');

-- Employees Table
CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(20),
    department VARCHAR(100),
    designation VARCHAR(100),
    status employee_status DEFAULT 'active',
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Asset Categories Table
CREATE TABLE IF NOT EXISTS asset_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    description TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Assets Table
CREATE TABLE IF NOT EXISTS assets (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    "serialNumber" VARCHAR(255) NOT NULL UNIQUE,
    model VARCHAR(100),
    make VARCHAR(100),
    "categoryId" INTEGER REFERENCES asset_categories(id) ON DELETE SET NULL,
    "purchaseDate" DATE,
    "purchasePrice" DECIMAL(10, 2),
    status asset_status DEFAULT 'in_stock',
    location VARCHAR(255),
    remarks TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Asset Transactions Table
CREATE TABLE IF NOT EXISTS asset_transactions (
    id SERIAL PRIMARY KEY,
    "assetId" INTEGER NOT NULL REFERENCES assets(id) ON DELETE CASCADE,
    "employeeId" INTEGER REFERENCES employees(id) ON DELETE SET NULL,
    "transactionType" transaction_type NOT NULL,
    "issueDate" DATE,
    "returnDate" DATE,
    reason VARCHAR(255),
    remarks TEXT,
    "createdAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create Indexes
CREATE INDEX idx_employees_status ON employees(status);
CREATE INDEX idx_assets_status ON assets(status);
CREATE INDEX idx_assets_category ON assets("categoryId");
CREATE INDEX idx_transactions_asset ON asset_transactions("assetId");
CREATE INDEX idx_transactions_employee ON asset_transactions("employeeId");
CREATE INDEX idx_transactions_type ON asset_transactions("transactionType");

