const express = require('express');
const { 
    getOrariDisponibili, 
    createPrenotazione, 
    getPrenotazioniUtente 
} = require('../controllers/prenotazioniController');

const router = express.Router();

// GET /api/prenotazioni/orari - Orari disponibili
router.get('/orari', getOrariDisponibili);

// POST /api/prenotazioni/prenota - Prenota orario
router.post('/prenota', createPrenotazione);

// GET /api/prenotazioni/storico/:userId - Storico prenotazioni utente
router.get('/storico/:userId', getPrenotazioniUtente);

// GET /api/prenotazioni/:userId - Storico prenotazioni (compatibilità frontend)
router.get('/prenotazioni/:userId', getPrenotazioniUtente);

module.exports = router;
