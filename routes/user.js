const express = require('express');
const path = require('path');
const rootDir = require('../utils/pathUtil');
const user = express.Router();

const db = require('../db');

user.get("/", (req , res ,next) => {
  res.sendFile(path.join(rootDir ,'views', 'index.html'));
});

user.post('/add', (req,res,next) => {
  const { day1, day2, day3, day4, day5, day6, day7 } = req.body;

  const sql = "insert into MilkCollection (day1,day2,day3,day4,day5,day6,day7) values (?,?,?,?,?,?,?)";

  db.query( sql ,[day1,day2,day3,day4,day5,day6,day7], (err) =>{
    if(err) throw err;
    res.redirect('/');
  });
});

module.exports = user;