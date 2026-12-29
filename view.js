const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, 'monuy.db'));
console.table(db.prepare('SELECT * FROM enquiries ORDER BY id DESC').all());