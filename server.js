const express = require('express');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const app = express();

const db = new DatabaseSync(path.join(__dirname, 'monuy.db'));
db.exec(`CREATE TABLE IF NOT EXISTS enquiries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TEXT DEFAULT CURRENT_TIMESTAMP
)`);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'monuy.html'));
});

app.post('/api/contact', (req, res) => {
  const body = req.body || {};
  const name = String(body.name || '').trim();
  const phone = String(body.phone || '').trim();
  const message = String(body.message || '').trim();

  if (!name || !phone || !message) {
    return res.status(400).json({ ok: false, error: 'Sabhi field bharo' });
  }

  db.prepare('INSERT INTO enquiries (name, phone, message) VALUES (?, ?, ?)')
    .run(name, phone, message);

  res.json({ ok: true });
});

app.listen(3000, () => {
  console.log('Website: http://localhost:3000');
});