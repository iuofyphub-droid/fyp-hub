const db = require('better-sqlite3')('./dev.db');
console.log('tables:', db.prepare("SELECT name FROM sqlite_master WHERE type='table'").all());
console.log(db.prepare("PRAGMA table_info('User')").all());
console.log(db.prepare("PRAGMA table_info('Faculty')").all());
console.log(db.prepare("PRAGMA table_info('Department')").all());
console.log(db.prepare("PRAGMA table_info('Project')").all());
