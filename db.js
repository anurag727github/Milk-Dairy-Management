const mysql = require('mysql2');

const db = mysql.createConnection({
	host : 'localhost',
	user : 'root',
	password :'student',
	database : 'milkdairy'
});

db.connect((err)=>{
	if(err){
		console.error('error');
	};
	console.log('Database Connected');
});

module.exports =db;