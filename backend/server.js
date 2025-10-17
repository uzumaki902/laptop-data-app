const express = require('express');
const cors = require('cors');
const path = require('path');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

// Serve frontend static files
const frontendDir = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendDir));

// Basic test route (also used by health checks)
app.get('/health', (req, res) => res.send('Backend running'));

// Serve index for root
app.get('/', (req, res) => res.sendFile(path.join(frontendDir, 'index.html')));

// SQL console endpoint
app.post('/api/query', (req, res) => {
  const { sql } = req.body;
  if (!sql) return res.status(400).json({ error: 'SQL query required' });

  // Optional safety filter
  const forbidden = ['DROP', 'CREATE', 'ALTER', 'TRUNCATE'];
  if (forbidden.some(word => sql.toUpperCase().includes(word))) {
    return res.status(403).json({ error: 'Forbidden SQL operation' });
  }

  db.query(sql, (err, results) => {
    if (err) return res.status(400).json({ error: err.sqlMessage });
    res.json(results);
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
