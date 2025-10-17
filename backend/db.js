const mysql = require('mysql2');

// Create MySQL connection (use env var MYSQL_PASSWORD to override the default)
// mysql2 has better support for recent MySQL server auth methods
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: process.env.MYSQL_PASSWORD || 'Mf1awot3fiC!',
  database: 'laptopdb',
  multipleStatements: true
});

db.connect(err => {
  if (err) {
    // Log the error but don't throw so the server can still run for frontend/testing
    console.error('MySQL connection failed:', err.message);
  } else {
    console.log('Connected to MySQL');
  }
});

module.exports = db;
