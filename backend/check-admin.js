const { db } = require('./db');

setTimeout(() => {
  db.query('SELECT * FROM utenti WHERE username = ?', ['paolodoesntmatter'], (err, results) => {
    if (err) {
      console.error('Errore query:', err);
    } else {
      console.log('Admin user found:', results);
    }
    process.exit();
  });
}, 3000); // Aspetta 3 secondi per il database
