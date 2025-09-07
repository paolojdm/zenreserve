const bcrypt = require('bcryptjs');
const { dbUtils } = require('../db');

// Controller per la registrazione utente
const registerUser = async (req, res) => {
    const { nome, username, email, password } = req.body;
    
    if (!nome || !username || !email || !password) {
        return res.status(400).json({ error: 'Tutti i campi sono obbligatori' });
    }

    // Validazione username (alfanumerico, 3-20 caratteri)
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username)) {
        return res.status(400).json({ error: 'Username deve essere 3-20 caratteri alfanumerici' });
    }
    
    try {
        // Controlla se username esiste già
        dbUtils.checkUsernameExists(username, async (err, usernameResults) => {
            if (err) {
                return res.status(500).json({ error: 'Errore del server' });
            }
            
            if (usernameResults.length > 0) {
                return res.status(400).json({ error: 'Username già in uso' });
            }
            
            // Controlla se email esiste già
            dbUtils.checkEmailExists(email, async (err, emailResults) => {
                if (err) {
                    return res.status(500).json({ error: 'Errore del server' });
                }
                
                if (emailResults.length > 0) {
                    return res.status(400).json({ error: 'Email già registrata' });
                }
                
                // Hash della password
                const hashedPassword = await bcrypt.hash(password, 10);
                
                // Crea l'utente
                dbUtils.createUser(nome, username, email, hashedPassword, (err, result) => {
                    if (err) {
                        return res.status(500).json({ error: 'Errore durante la registrazione' });
                    }
                    
                    res.status(201).json({ 
                        message: 'Utente registrato con successo',
                        userId: result.insertId 
                    });
                });
            });
        });
    } catch (error) {
        res.status(500).json({ error: 'Errore del server' });
    }
};

// Controller per il login utente
const loginUser = (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ error: 'Username e password sono obbligatori' });
    }
    
    dbUtils.getUserByUsername(username, async (err, results) => {
        if (err) {
            return res.status(500).json({ error: 'Errore del server' });
        }
        
        if (results.length === 0) {
            return res.status(401).json({ error: 'Credenziali non valide' });
        }
        
        const user = results[0];
        
        try {
            const isPasswordValid = await bcrypt.compare(password, user.password);
            
            if (!isPasswordValid) {
                return res.status(401).json({ error: 'Credenziali non valide' });
            }
            
            res.json({
                message: 'Login effettuato con successo',
                user: {
                    id: user.id,
                    nome: user.nome,
                    username: user.username,
                    email: user.email,
                    ruolo: user.ruolo
                }
            });
        } catch (error) {
            res.status(500).json({ error: 'Errore del server' });
        }
    });
};

module.exports = {
    registerUser,
    loginUser
};
