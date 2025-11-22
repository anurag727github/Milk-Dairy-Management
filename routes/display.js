// routes/display.js
const express = require('express');
const display = express.Router();
const mysql = require('mysql');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'student',
  database: 'milkdairy'
});

// Route for all records
display.get('/users', (req, res) => {
  connection.query('SELECT * FROM MilkCollection', function(err, results) {
    if (err) {
      console.error('Database query error:', err);
      return res.status(500).send('Database error: ' + err.message); // Report error
    }
    res.json(results); // Send array of objects to frontend
  });
});

module.exports = display;
