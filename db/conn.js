const mysql = require('mysql2');

const conn = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  port: "3306",
  password: 'root',
  database: 'api_basica'
});

conn.connect((err) => {
  if (err) {
    console.error('Erro ao conectar no MySQL:', err);
    return;
  }
  console.log('Conexão com MySQL estabelecida.');
});

module.exports = conn;
