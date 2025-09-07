const { dbUtils, db } = require('../db');

// Controller per ottenere tutte le prenotazioni (ADMIN)
const getAllPrenotazioni = (req, res) => {
    dbUtils.getAllPrenotazioni((err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        res.json({
            message: 'Prenotazioni caricate con successo',
            prenotazioni: results
        });
    });
};

// Controller per ottenere tutti gli utenti (ADMIN)
const getAllUtenti = (req, res) => {
    dbUtils.getAllUtenti((err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        res.json({
            message: 'Utenti caricati con successo',
            utenti: results
        });
    });
};

// Controller per eliminare una prenotazione (ADMIN)
const deletePrenotazione = (req, res) => {
    const { id } = req.params;
    
    if (!id) {
        return res.status(400).json({ error: 'ID prenotazione obbligatorio' });
    }
    
    dbUtils.deletePrenotazione(id, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Prenotazione non trovata' });
        }
        
        res.json({
            message: 'Prenotazione eliminata con successo'
        });
    });
};

// Controller per aggiungere nuovo orario disponibile (ADMIN)
const addOrarioDisponibile = (req, res) => {
    const { data, orario } = req.body;
    
    if (!data || !orario) {
        return res.status(400).json({ error: 'Data e orario sono obbligatori' });
    }
    
    dbUtils.addOrarioDisponibile(data, orario, (err, result) => {
        if (err) {
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ error: 'Orario già esistente' });
            }
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        res.json({
            message: 'Orario aggiunto con successo',
            id: result.insertId
        });
    });
};

// Controller per rimuovere orario disponibile (ADMIN)
const removeOrarioDisponibile = (req, res) => {
    const { data, orario } = req.body;
    
    if (!data || !orario) {
        return res.status(400).json({ error: 'Data e orario sono obbligatori' });
    }
    
    dbUtils.removeOrarioDisponibile(data, orario, (err, result) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Orario non trovato' });
        }
        
        res.json({
            message: 'Orario rimosso con successo'
        });
    });
};

// Controller per statistiche dashboard (ADMIN)
const getDashboardStats = (req, res) => {
    console.log('📊 Richiesta statistiche dashboard...');
    
    const stats = {};
    let completed = 0;
    const totalOperations = 4;

    // Conta tutte le prenotazioni
    dbUtils.getAllPrenotazioni((err, prenotazioni) => {
        if (err) {
            console.error('❌ Errore conteggio prenotazioni:', err);
            stats.totalPrenotazioni = 0;
        } else {
            stats.totalPrenotazioni = prenotazioni.length;
            
            // Conta prenotazioni di oggi
            const today = new Date().toISOString().split('T')[0];
            const prenotazioniOggi = prenotazioni.filter(p => {
                const dataPrenotazione = new Date(p.created_at).toISOString().split('T')[0];
                return dataPrenotazione === today;
            });
            stats.prenotazioniOggi = prenotazioniOggi.length;
        }
        
        completed += 2; // Contiamo sia totalPrenotazioni che prenotazioniOggi
        checkCompletion();
    });

    // Conta tutti gli utenti
    dbUtils.getAllUtenti((err, utenti) => {
        if (err) {
            console.error('❌ Errore conteggio utenti:', err);
            stats.totalUtenti = 0;
        } else {
            stats.totalUtenti = utenti.length;
        }
        
        completed += 1;
        checkCompletion();
    });

    // Conta orari disponibili
    dbUtils.getOrariDisponibili((err, orari) => {
        if (err) {
            console.error('❌ Errore conteggio orari:', err);
            stats.orariDisponibili = 0;
        } else {
            stats.orariDisponibili = orari.length;
        }
        
        completed += 1;
        checkCompletion();
    });

    function checkCompletion() {
        if (completed === totalOperations) {
            console.log('✅ Statistiche dashboard completate:', stats);
            res.json({
                message: 'Statistiche dashboard caricate con successo',
                stats: stats
            });
        }
    }
};

module.exports = {
    getAllPrenotazioni,
    getAllUtenti,
    deletePrenotazione,
    addOrarioDisponibile,
    removeOrarioDisponibile,
    getDashboardStats
};
