-- 🚨 LEGACY DATABASE SCHEMA
-- Run this to create the initial database tables

-- Table 1: Stores Patient Info
CREATE TABLE IF NOT EXISTS patients (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT,
    phone TEXT
);

-- Table 2: Stores Inventory of Medicines (Optional for this challenge, but good to have)
CREATE TABLE IF NOT EXISTS medicines_inventory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    stock_qty INTEGER,
    unit_price REAL
);

-- 🚨 MISSING TABLE
-- We need a table to store the actual RECEIPTS.
-- It should link to a Patient and store the Total Amount and Date.
-- HINT: You might also need a 'receipt_items' table to store which medicines were in a specific receipt.

-- TODO: CREATE TABLE receipts ...