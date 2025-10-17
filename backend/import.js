const fs = require('fs');
const path = require('path');
const db = require('./db');

const csvFile = path.join(__dirname, '..', 'data', 'laptop_data_raw.csv');

function sanitize(value) {
  if (value === undefined || value === null) return null;
  const v = value.toString().trim();
  if (v === '' || v.toLowerCase().includes('xx') || v.toLowerCase().includes('??')) return null;
  return v;
}

function createTable(cb) {
  const sql = `
    CREATE TABLE IF NOT EXISTS laptops (
      id INT AUTO_INCREMENT PRIMARY KEY,
      Company VARCHAR(128),
      TypeName VARCHAR(128),
      Inches VARCHAR(32),
      ScreenResolution VARCHAR(128),
      Cpu VARCHAR(128),
      Ram VARCHAR(32),
      Memory VARCHAR(128),
      Gpu VARCHAR(128),
      OpSys VARCHAR(64),
      Weight VARCHAR(64),
      Price VARCHAR(64)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `;
  db.query(sql, cb);
}

function importCsv() {
  const content = fs.readFileSync(csvFile, 'utf8');
  const lines = content.split(/\r?\n/).filter(Boolean);
  const header = lines.shift().split(',');

  const insertSql = 'INSERT INTO laptops (Company,TypeName,Inches,ScreenResolution,Cpu,Ram,Memory,Gpu,OpSys,Weight,Price) VALUES ?';
  const values = [];

  for (const line of lines) {
    const cols = line.split(',');
    if (cols.length < 11) continue; // skip malformed
    const row = cols.slice(0,11).map(sanitize);
    values.push(row);
  }

  if (values.length === 0) return console.log('No rows to import');

  db.query(insertSql, [values], (err, res) => {
    if (err) return console.error('Import error:', err.message);
    console.log(`Imported ${res.affectedRows} rows into laptops`);
    process.exit(0);
  });
}

createTable(err => {
  if (err) { console.error('Create table error:', err.message); process.exit(1); }
  console.log('Table ready — starting import');
  importCsv();
});
