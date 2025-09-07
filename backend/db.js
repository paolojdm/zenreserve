const mysql = require('mysql2');

// Prima connessione SENZA database specifico per crearlo
const connectionWithoutDB = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Inserire password MySQL se necessario
    // NON specifichiamo il database qui!
});

let db; // La connessione finale al database

// RIMUOVO l'inizializzazione sincrona che causava conflitti
console.log('🔄 Inizializzo database in modo asincrono...');

// Connessione iniziale per creare il database
connectionWithoutDB.connect((err) => {
    if (err) {
        console.error('Errore connessione MySQL:', err);
        return;
    }
    console.log('✅ Connesso a MySQL');
    
    // PRIMA crea il database
    createDatabaseIfNotExists();
});

// Funzione per creare il database se non esiste
function createDatabaseIfNotExists() {
    const createDbQuery = 'CREATE DATABASE IF NOT EXISTS zenreserve_db';
    
    connectionWithoutDB.query(createDbQuery, (err) => {
        if (err) {
            console.error('Errore creazione database:', err);
            return;
        }
        console.log('✅ Database zenreserve_db creato/verificato');
        
        // Chiudi la connessione temporanea
        connectionWithoutDB.end();
        
        // ADESSO crea la connessione finale al database
        connectToDatabase();
    });
}

// Connessione finale al database specifico
function connectToDatabase() {
    db = mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: '',
        database: 'zenreserve_db' // Adesso esiste!
    });
    
    db.connect((err) => {
        if (err) {
            console.error('Errore connessione al database zenreserve_db:', err);
            return;
        }
        console.log('✅ Connesso al database zenreserve_db');
        
        // Crea le tabelle solo se non esistono (SENZA pulire)
        createTablesIfNotExist();
    });
}

// Funzione per creare le tabelle solo se non esistono (SENZA cancellare i dati)
function createTablesIfNotExist() {
    console.log('📋 Controllo/creazione tabelle...');
    
    // Crea le tabelle solo se non esistono - NON cancella i dati esistenti
    createTables();
}

// Funzione per creare le tabelle
function createTables() {
    // Tabella utenti con ruolo admin
    const createUsersTable = `
        CREATE TABLE IF NOT EXISTS utenti (
            id INT AUTO_INCREMENT PRIMARY KEY,
            nome VARCHAR(100) NOT NULL,
            username VARCHAR(50) UNIQUE NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(255) NOT NULL,
            ruolo ENUM('utente', 'admin') DEFAULT 'utente',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    `;

    // Tabella orari disponibili
    const createOrariTable = `
        CREATE TABLE IF NOT EXISTS orari_disponibili (
            id INT AUTO_INCREMENT PRIMARY KEY,
            data DATE NOT NULL,
            orario TIME NOT NULL,
            disponibile BOOLEAN DEFAULT TRUE,
            UNIQUE KEY unique_orario (data, orario)
        )
    `;

    // Tabella prenotazioni
    const createPrenotazioniTable = `
        CREATE TABLE IF NOT EXISTS prenotazioni (
            id INT AUTO_INCREMENT PRIMARY KEY,
            id_utente INT NOT NULL,
            data DATE NOT NULL,
            orario TIME NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (id_utente) REFERENCES utenti(id) ON DELETE CASCADE,
            UNIQUE KEY unique_prenotazione (data, orario)
        )
    `;

    // Crea tabella utenti
    db.query(createUsersTable, (err) => {
        if (err) {
            console.error('Errore creazione tabella utenti:', err);
            return;
        }
        console.log('✅ Tabella utenti creata/verificata');
        
        // Inserisci admin subito
        insertAdminUser();
    });

    // Crea tabella orari disponibili
    db.query(createOrariTable, (err) => {
        if (err) {
            console.error('Errore creazione tabella orari_disponibili:', err);
            return;
        }
        console.log('✅ Tabella orari_disponibili creata/verificata');
        
        // Inserisci orari di esempio
        insertSampleOrari();
    });

    // Crea tabella prenotazioni
    db.query(createPrenotazioniTable, (err) => {
        if (err) {
            console.error('Errore creazione tabella prenotazioni:', err);
            return;
        }
        console.log('✅ Tabella prenotazioni creata/verificata');
    });
}

// Funzione per inserire l'utente admin (solo se non esiste)
async function insertAdminUser() {
    const bcrypt = require('bcryptjs');
    
    // Prima controlla se l'admin esiste già
    db.query('SELECT id FROM utenti WHERE username = ?', ['paolodoesntmatter'], async (err, results) => {
        if (err) {
            console.error('Errore controllo admin esistente:', err);
            return;
        }
        
        if (results.length > 0) {
            console.log('👨‍💼 ✅ Utente admin già esistente: paolodoesntmatter');
            return; // Admin esiste già, non lo ricreo
        }
        
        try {
            // Hash della password admin
            const hashedPassword = await bcrypt.hash('ZenRes2025@', 10);
            
            const insertAdminQuery = `
                INSERT INTO utenti (nome, username, email, password, ruolo) 
                VALUES (?, ?, ?, ?, ?)
            `;
            
            db.query(insertAdminQuery, [
                'Paolo Urgesi',
                'paolodoesntmatter', 
                'paolourgesi97@libero.it',
                hashedPassword,
                'admin'
            ], (err, result) => {
                if (err) {
                    console.error('Errore inserimento admin:', err);
                    return;
                }
                console.log('👨‍💼 ✅ Utente admin creato: paolodoesntmatter');
            });
        } catch (error) {
            console.error('Errore hash password admin:', error);
        }
    });
}
// Funzione per inserire orari di esempio (solo se la tabella è vuota)
function insertSampleOrari() {
    // Prima controlla se ci sono già orari
    db.query('SELECT COUNT(*) as count FROM orari_disponibili', (err, results) => {
        if (err) {
            console.error('Errore controllo orari esistenti:', err);
            return;
        }
        
        if (results[0].count > 0) {
            console.log('✅ Orari già presenti nel database');
            return; // Orari esistono già, non li ricreo
        }
        
        const sampleOrari = [];
        
        // Genera orari per i prossimi 30 giorni
        const today = new Date();
        const orariGiornalieri = ['09:00:00', '10:00:00', '11:00:00', '14:00:00', '15:00:00', '16:00:00', '17:00:00', '18:00:00', '19:00:00'];
        
        for (let i = 0; i < 30; i++) {
            const currentDate = new Date(today);
            currentDate.setDate(today.getDate() + i);
            const dateString = currentDate.toISOString().split('T')[0];
            
            orariGiornalieri.forEach(orario => {
                sampleOrari.push([dateString, orario, true]);
            });
        }
        
        const insertOrariQuery = 'INSERT INTO orari_disponibili (data, orario, disponibile) VALUES ?';
        
        db.query(insertOrariQuery, [sampleOrari], (err) => {
            if (err) {
                console.error('Errore inserimento orari di esempio:', err);
                return;
            }
            console.log('✅ Orari di esempio inseriti (30 giorni, 9 orari/giorno)');
        });
    });
}

// Funzioni utility per le query
const dbUtils = {
    // Query utenti
    createUser: (nome, username, email, hashedPassword, callback) => {
        const query = 'INSERT INTO utenti (nome, username, email, password, ruolo) VALUES (?, ?, ?, ?, ?)';
        db.query(query, [nome, username, email, hashedPassword, 'utente'], callback);
    },
    
    getUserByUsername: (username, callback) => {
        const query = 'SELECT * FROM utenti WHERE username = ?';
        db.query(query, [username], callback);
    },
    
    getUserByEmail: (email, callback) => {
        const query = 'SELECT * FROM utenti WHERE email = ?';
        db.query(query, [email], callback);
    },
    
    checkUsernameExists: (username, callback) => {
        const query = 'SELECT id FROM utenti WHERE username = ?';
        db.query(query, [username], callback);
    },
    
    checkEmailExists: (email, callback) => {
        const query = 'SELECT id FROM utenti WHERE email = ?';
        db.query(query, [email], callback);
    },
    
    getUserById: (id, callback) => {
        const query = 'SELECT * FROM utenti WHERE id = ?';
        db.query(query, [id], callback);
    },
    
    // Query orari
    getOrariDisponibili: (callback) => {
        const query = `
            SELECT o.* FROM orari_disponibili o 
            LEFT JOIN prenotazioni p ON o.data = p.data AND o.orario = p.orario 
            WHERE p.id IS NULL AND o.data >= CURDATE() 
            ORDER BY o.data, o.orario
        `;
        db.query(query, callback);
    },
    
    // Query prenotazioni
    createPrenotazione: (idUtente, data, orario, callback) => {
        const query = 'INSERT INTO prenotazioni (id_utente, data, orario) VALUES (?, ?, ?)';
        db.query(query, [idUtente, data, orario], callback);
    },
    
    getPrenotazioniUtente: (idUtente, callback) => {
        const query = `
            SELECT p.*, u.nome, u.email, u.username 
            FROM prenotazioni p 
            JOIN utenti u ON p.id_utente = u.id 
            WHERE p.id_utente = ? 
            ORDER BY p.data, p.orario
        `;
        db.query(query, [idUtente], callback);
    },
    
    checkOrarioDisponibile: (data, orario, callback) => {
        const query = 'SELECT * FROM prenotazioni WHERE data = ? AND orario = ?';
        db.query(query, [data, orario], callback);
    },
    
    // Query ADMIN
    getAllPrenotazioni: (callback) => {
        const query = `
            SELECT p.*, u.nome, u.email, u.username 
            FROM prenotazioni p 
            JOIN utenti u ON p.id_utente = u.id 
            ORDER BY p.data, p.orario
        `;
        db.query(query, callback);
    },
    
    getAllUtenti: (callback) => {
        const query = 'SELECT id, nome, username, email, ruolo, created_at FROM utenti WHERE ruolo != "admin" ORDER BY created_at DESC';
        db.query(query, callback);
    },
    
    deletePrenotazione: (id, callback) => {
        const query = 'DELETE FROM prenotazioni WHERE id = ?';
        db.query(query, [id], callback);
    },
    
    addOrarioDisponibile: (data, orario, callback) => {
        const query = 'INSERT INTO orari_disponibili (data, orario, disponibile) VALUES (?, ?, true)';
        db.query(query, [data, orario], callback);
    },
    
    removeOrarioDisponibile: (data, orario, callback) => {
        const query = 'DELETE FROM orari_disponibili WHERE data = ? AND orario = ?';
        db.query(query, [data, orario], callback);
    }
};

// Esporta la connessione database e le utility
module.exports = {
    db,
    dbUtils
};
