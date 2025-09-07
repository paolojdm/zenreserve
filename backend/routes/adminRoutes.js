const express = require('express');
const { 
    getAllPrenotazioni,
    getAllUtenti, 
    deletePrenotazione,
    addOrarioDisponibile,
    removeOrarioDisponibile,
    getDashboardStats
} = require('../controllers/adminController');

const router = express.Router();

// GET /api/admin/dashboard - Statistiche dashboard
router.get('/dashboard', getDashboardStats);

// GET /api/admin/prenotazioni - Tutte le prenotazioni
router.get('/prenotazioni', getAllPrenotazioni);

// GET /api/admin/utenti - Tutti gli utenti
router.get('/utenti', getAllUtenti);

// DELETE /api/admin/prenotazioni/:id - Elimina prenotazione
router.delete('/prenotazioni/:id', deletePrenotazione);

// POST /api/admin/orari - Aggiungi orario disponibile
router.post('/orari', addOrarioDisponibile);

// DELETE /api/admin/orari - Rimuovi orario disponibile
router.delete('/orari', removeOrarioDisponibile);

module.exports = router;
