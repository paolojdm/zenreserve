// Base URL per le API
const BASE_URL = 'http://192.168.1.7:3000/api';

// Funzione generica per le chiamate API
const apiCall = async (endpoint, options = {}) => {
    try {
        const url = `${BASE_URL}${endpoint}`;
        const config = {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers,
            },
            ...options,
        };

        const response = await fetch(url, config);
        const data = await response.json();

        if (!response.ok) {
            // Per errori di autenticazione (401, 400), restituisci l'errore del server
            return { success: false, error: data.error || `HTTP error! status: ${response.status}` };
        }

        return { success: true, data };
    } catch (error) {
        console.error('API call error:', error);
        return { success: false, error: error.message };
    }
};

// API per autenticazione
export const authAPI = {
    // Login utente (ora con username)
    login: async (username, password) => {
        return await apiCall('/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        });
    },

    // Registrazione utente (ora con username)
    register: async (nome, username, email, password) => {
        return await apiCall('/register', {
            method: 'POST',
            body: JSON.stringify({ nome, username, email, password }),
        });
    },
};

// API per prenotazioni
export const prenotazioniAPI = {
    // Ottieni orari disponibili
    getOrari: async () => {
        return await apiCall('/orari');
    },

    // Crea prenotazione
    prenota: async (idUtente, data, orario) => {
        return await apiCall('/prenota', {
            method: 'POST',
            body: JSON.stringify({ idUtente, data, orario }),
        });
    },

    // Ottieni storico prenotazioni
    getStorico: async (userId) => {
        return await apiCall(`/prenotazioni/${userId}`);
    },
};

// API per admin
export const adminAPI = {
    // Dashboard stats
    getDashboardStats: async () => {
        return await apiCall('/admin/dashboard');
    },

    // Gestione prenotazioni
    getAllPrenotazioni: async () => {
        return await apiCall('/admin/prenotazioni');
    },

    deletePrenotazione: async (id) => {
        return await apiCall(`/admin/prenotazioni/${id}`, {
            method: 'DELETE'
        });
    },

    // Gestione utenti
    getAllUtenti: async () => {
        return await apiCall('/admin/utenti');
    },

    // Gestione orari
    addOrario: async (data, orario) => {
        return await apiCall('/admin/orari', {
            method: 'POST',
            body: JSON.stringify({ data, orario })
        });
    },

    removeOrario: async (data, orario) => {
        return await apiCall('/admin/orari', {
            method: 'DELETE',
            body: JSON.stringify({ data, orario })
        });
    },
};

// Funzione per gestire errori di rete
export const handleNetworkError = (error) => {
    // Controlla se error esiste ed è una stringa
    if (!error || typeof error !== 'string') {
        return 'Si è verificato un errore imprevisto.';
    }
    
    if (error.includes('fetch')) {
        return 'Impossibile connettersi al server. Controlla la connessione internet.';
    }
    if (error.includes('timeout')) {
        return 'Richiesta scaduta. Riprova più tardi.';
    }
    return error;
};

// Configurazione API (per test locali o produzione)
export const API_CONFIG = {
    BASE_URL,
    TIMEOUT: 10000, // 10 secondi
    RETRY_ATTEMPTS: 3,
};
