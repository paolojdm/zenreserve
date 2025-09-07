// Utility per la validazione di input e dati

// Validazione email
export const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Validazione username
export const isValidUsername = (username) => {
    if (!username || username.length < 3) {
        return { valid: false, message: 'L\'username deve essere di almeno 3 caratteri' };
    }
    if (username.length > 20) {
        return { valid: false, message: 'L\'username non può superare i 20 caratteri' };
    }
    if (!/^[a-zA-Z0-9_]+$/.test(username)) {
        return { valid: false, message: 'L\'username può contenere solo lettere, numeri e underscore' };
    }
    return { valid: true, message: '' };
};

// Validazione password
export const isValidPassword = (password) => {
    // Almeno 6 caratteri
    if (password.length < 6) {
        return { valid: false, message: 'La password deve essere di almeno 6 caratteri' };
    }
    return { valid: true, message: '' };
};

// Validazione nome
export const isValidNome = (nome) => {
    if (!nome || nome.trim().length < 2) {
        return { valid: false, message: 'Il nome deve essere di almeno 2 caratteri' };
    }
    if (nome.trim().length > 50) {
        return { valid: false, message: 'Il nome non può superare i 50 caratteri' };
    }
    return { valid: true, message: '' };
};

// Validazione form di registrazione
export const validateRegistrationForm = (nome, username, email, password) => {
    const errors = {};
    
    // Validazione nome
    if (!nome || nome.trim().length === 0) {
        errors.nome = 'Il nome è obbligatorio';
    } else {
        const nomeValidation = isValidNome(nome);
        if (!nomeValidation.valid) {
            errors.nome = nomeValidation.message;
        }
    }
    
    // Validazione username
    if (!username || username.trim().length === 0) {
        errors.username = 'L\'username è obbligatorio';
    } else {
        const usernameValidation = isValidUsername(username);
        if (!usernameValidation.valid) {
            errors.username = usernameValidation.message;
        }
    }
    
    // Validazione email
    if (!email || email.trim().length === 0) {
        errors.email = 'L\'email è obbligatoria';
    } else if (!isValidEmail(email)) {
        errors.email = 'Inserisci un\'email valida';
    }
    
    // Validazione password
    if (!password || password.length === 0) {
        errors.password = 'La password è obbligatoria';
    } else {
        const passwordValidation = isValidPassword(password);
        if (!passwordValidation.valid) {
            errors.password = passwordValidation.message;
        }
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

// Validazione form di login (ora con username)
export const validateLoginForm = (username, password) => {
    const errors = {};
    
    if (!username || username.trim().length === 0) {
        errors.username = 'L\'username è obbligatorio';
    }
    
    if (!password || password.length === 0) {
        errors.password = 'La password è obbligatoria';
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
};

// Sanitizzazione input (rimuove caratteri pericolosi)
export const sanitizeInput = (input) => {
    if (typeof input !== 'string') return input;
    
    return input
        .replace(/[<>]/g, '') // Rimuove < >
        .replace(/javascript:/gi, '') // Rimuove javascript:
        .replace(/on\w+=/gi, '') // Rimuove event handlers
        .trim();
};

// Validazione ID utente
export const isValidUserId = (userId) => {
    return userId && !isNaN(userId) && parseInt(userId) > 0;
};

// Validazione data di prenotazione
export const isValidBookingDate = (dataString) => {
    if (!dataString) return false;
    
    const data = new Date(dataString);
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0);
    
    // La data deve essere valida e non nel passato
    return !isNaN(data.getTime()) && data >= oggi;
};

// Validazione orario di prenotazione (formato HH:MM)
export const isValidBookingTime = (orarioString) => {
    if (!orarioString) return false;
    
    const timeRegex = /^([01]?[0-9]|2[0-3]):[0-5][0-9]$/;
    return timeRegex.test(orarioString);
};

// Funzione di validazione completa per i dati di prenotazione
export const validateBookingData = (userId, data, orario) => {
    const errors = [];
    
    if (!isValidUserId(userId)) {
        errors.push('ID utente non valido');
    }
    
    if (!isValidBookingDate(data)) {
        errors.push('Data non valida o nel passato');
    }
    
    if (!isValidBookingTime(orario)) {
        errors.push('Orario non valido');
    }
    
    return {
        isValid: errors.length === 0,
        errors
    };
};
