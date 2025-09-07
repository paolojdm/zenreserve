const { dbUtils } = require('../db');

// Controller per ottenere gli orari disponibili
const getOrariDisponibili = (req, res) => {
    dbUtils.getOrariDisponibili((err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore nel recupero degli orari' });
        }
        
        res.json({
            message: 'Orari disponibili recuperati con successo',
            orari: results
        });
    });
};

// Controller per creare una prenotazione
const createPrenotazione = (req, res) => {
    const { idUtente, data, orario } = req.body;
    
    if (!idUtente || !data || !orario) {
        return res.status(400).json({ error: 'ID utente, data e orario sono obbligatori' });
    }
    
    // Controlla se l'orario è già prenotato
    dbUtils.checkOrarioDisponibile(data, orario, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        if (results.length > 0) {
            return res.status(400).json({ error: 'Orario già prenotato' });
        }
        
        // Crea la prenotazione
        dbUtils.createPrenotazione(idUtente, data, orario, (err, result) => {
            if (err) {
                return res.status(500).json({ error: 'Errore durante la prenotazione' });
            }
            
            res.status(201).json({
                message: 'Prenotazione effettuata con successo',
                prenotazioneId: result.insertId
            });
        });
    });
};

// Controller per ottenere le prenotazioni di un utente
const getPrenotazioniUtente = (req, res) => {
    const userId = req.params.userId;
    
    if (!userId) {
        return res.status(400).json({ error: 'ID utente richiesto' });
    }
    
    dbUtils.getPrenotazioniUtente(userId, (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore nel recupero delle prenotazioni' });
        }
        
        res.json({
            message: 'Prenotazioni recuperate con successo',
            prenotazioni: results
        });
    });
};

module.exports = {
    getOrariDisponibili,
    createPrenotazione,
    getPrenotazioniUtente
};
