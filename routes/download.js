const express = require('express');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const download = express.Router();
const fs = require('fs');

const db = require('../db');

download.get('/download', (req, res) => {
    const sql = `SELECT id, ROUND((day1 + day2 + day3 + day4 + day5 + day6 + day7) * 70) AS Total FROM MilkCollection`;
    
    db.query(sql, (err, result) => {
        if(err) throw err;
        
       
        let content = result.map(u => `ID: ${u.id} - TotalBill: Rs. ${u.Total}`).join('\n');
        
        
        fs.writeFile('logs/bill.txt', content, (err) => {
            if(err) throw err;
            res.download('logs/bill.txt');
        });
    });
});

module.exports = download;