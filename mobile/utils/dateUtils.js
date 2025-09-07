// Utility per la formattazione delle date e orari

// Formatta una data in formato italiano
export const formatData = (dataString) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('it-IT', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    });
};

// Formatta un orario rimuovendo i secondi
export const formatOrario = (orarioString) => {
    if (!orarioString) return '';
    return orarioString.substring(0, 5); // Prende solo HH:MM
};

// Formatta data e ora insieme
export const formatDataOra = (dataString, oraString = null) => {
    const data = new Date(dataString);
    const dataFormatted = data.toLocaleDateString('it-IT');
    
    if (oraString) {
        const oraFormatted = formatOrario(oraString);
        return `${dataFormatted} alle ${oraFormatted}`;
    }
    
    return `${dataFormatted} alle ${data.toLocaleTimeString('it-IT', { 
        hour: '2-digit', 
        minute: '2-digit' 
    })}`;
};

// Controlla se una data è nel passato
export const isDataPassata = (dataString) => {
    const data = new Date(dataString);
    const oggi = new Date();
    oggi.setHours(0, 0, 0, 0); // Reset ore per confronto solo data
    return data < oggi;
};

// Controlla se una data è oggi
export const isOggi = (dataString) => {
    const data = new Date(dataString);
    const oggi = new Date();
    return data.toDateString() === oggi.toDateString();
};

// Controlla se una data è domani
export const isDomani = (dataString) => {
    const data = new Date(dataString);
    const domani = new Date();
    domani.setDate(domani.getDate() + 1);
    return data.toDateString() === domani.toDateString();
};

// Ottiene il giorno della settimana in italiano
export const getGiornoSettimana = (dataString) => {
    const data = new Date(dataString);
    const giorni = [
        'Domenica', 'Lunedì', 'Martedì', 'Mercoledì', 
        'giovedì', 'Venerdì', 'Sabato'
    ];
    return giorni[data.getDay()];
};

// Formatta una data con informazioni relative (oggi, domani, etc.)
export const formatDataRelativa = (dataString) => {
    if (isOggi(dataString)) {
        return 'Oggi';
    } else if (isDomani(dataString)) {
        return 'Domani';
    } else {
        return `${getGiornoSettimana(dataString)} ${formatData(dataString)}`;
    }
};

// Calcola i giorni tra due date
export const calcolaGiorniDifferenza = (data1, data2) => {
    const date1 = new Date(data1);
    const date2 = new Date(data2);
    const diffTime = Math.abs(date2 - date1);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
};

// Controlla se un orario è nel passato (per oggi)
export const isOrarioPassato = (dataString, orarioString) => {
    if (!isOggi(dataString)) return false;
    
    const ora = new Date();
    const [ore, minuti] = orarioString.split(':');
    const orarioData = new Date();
    orarioData.setHours(parseInt(ore), parseInt(minuti), 0, 0);
    
    return orarioData < ora;
};

// Crea una data ISO string per il database
export const createISODate = (year, month, day) => {
    const data = new Date(year, month - 1, day);
    return data.toISOString().split('T')[0];
};
