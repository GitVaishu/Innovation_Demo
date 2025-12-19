const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
// const sqlite3 = require('sqlite3').verbose(); // Database driver (Commented out)

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// TODO: Initialize Database Connection here
// const db = new sqlite3.Database('./hospital.db');

// --- ROUTES ---

// 1. GET Root
app.get('/', (req, res) => {
    res.send("Medi-Script API is Running... but barely.");
});

// 2. POST Save Receipt
// 🚨 THE BROKEN PART
app.post('/api/save-receipt', (req, res) => {
    const data = req.body;
    
    console.log("Received Data:", data);

    // TODO: VALIDATION
    // Check if patient name exists? Check if medicine list is not empty?

    // TODO: DATABASE INSERTION
    // The previous dev didn't write the SQL query to insert this into the DB.
    // You need to insert the Patient, The Medicines, and the Transaction.

    res.status(501).json({ 
        message: "Not Implemented", 
        note: "You need to write the DB insertion logic here!" 
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});