const express = require('express');
const cors = require('cors');
const { db } = require('./db');

// Import routes
const authRoutes = require('./routes/authRoutes');
const prenotazioniRoutes = require('./routes/prenotazioniRoutes');
const adminRoutes = require('./routes/adminRoutes');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api', prenotazioniRoutes);
app.use('/api/admin', adminRoutes);

// Route di compatibilità dirette (senza router annidato)
app.post('/api/register', require('./controllers/authController').registerUser);
app.post('/api/login', require('./controllers/authController').loginUser);

// Rotta di base
app.get('/', (req, res) => {
    res.json({ 
        message: 'ZenReserve API Server attivo!', 
        endpoints: [
            'POST /api/auth/register - Registrazione utente',
            'POST /api/auth/login - Login utente', 
            'GET /api/orari - Orari disponibili',
            'POST /api/prenota - Prenota orario',
            'GET /api/storico/:userId - Storico prenotazioni',
            // Compatibilità vecchie route
            'POST /api/register - Registrazione utente (legacy)',
            'POST /api/login - Login utente (legacy)',
            'GET /api/prenotazioni/:userId - Storico prenotazioni (legacy)'
        ]
    });
});

// Gestione errori globale
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Errore interno del server' });
});

// 404 per rotte non trovate
app.use((req, res) => {
    res.status(404).json({ error: 'Endpoint non trovato' });
});

// Avvia il server
app.listen(PORT, () => {
    console.log(`🚀 ZenReserve Server avviato su http://localhost:${PORT}`);
    console.log(`📱 API endpoint disponibili su http://localhost:${PORT}/api/`);
});

module.exports = app;
