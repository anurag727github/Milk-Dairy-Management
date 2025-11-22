const express = require('express');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const search = express.Router();

const db = require('../db');

search.get('/record/:id', (req, res) => {
    const recordId = req.params.id; 

    const sql = "SELECT * FROM MilkCollection WHERE id = ?";

    db.query(sql, [recordId], (err, results) => {
        if (err) {
            console.error("Database error during search:", err);
            return res.status(500).send("Error fetching milk record.");
        }

        if (results.length === 0) {
            return res.status(404).send(`Milk record with ID ${recordId} not found.`);
        }
        res.send(`
            <h2>Milk Collection Record (ID: ${recordId})</h2>
            <pre>${JSON.stringify(results[0], null, 2)}</pre>
            <a href="/">Go Back Home</a>
        `);
    });
});


module.exports = search;