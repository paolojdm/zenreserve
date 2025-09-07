# ZenReserve - La Mia SPA High Tech

## Descrizione

ZenReserve è un'applicazione completa per la gestione delle prenotazioni di una SPA High Tech. Il sistema offre un'esperienza utente moderna e intuitiva, permettendo ai clienti di prenotare facilmente i propri trattamenti benessere e agli amministratori di gestire efficacemente tutte le operazioni.

L'applicazione è stata progettata con un'interfaccia elegante che riflette l'atmosfera rilassante di una SPA di lusso, utilizzando immagini suggestive e un design pulito. Il sistema gestisce completamente il ciclo di vita delle prenotazioni, dall'iscrizione dell'utente fino alla gestione amministrativa.

**Funzionalità principali per i clienti:**
- Registrazione e autenticazione sicura con username univoci
- Visualizzazione degli orari disponibili con interfaccia intuitiva
- Prenotazione semplice e veloce dei trattamenti
- Storico completo delle proprie prenotazioni
- Interfaccia responsive ottimizzata per dispositivi mobili

**Funzionalità amministrative:**
- Dashboard completa con statistiche in tempo reale
- Gestione completa degli utenti registrati
- Controllo e supervisione di tutte le prenotazioni
- Gestione flessibile degli orari disponibili
- Sistema di autenticazione amministrativa dedicato

Il sistema è stato sviluppato seguendo le migliori pratiche di sviluppo software, con particolare attenzione alla sicurezza, alla scalabilità e all'esperienza utente.

## Tecnologie Utilizzate

### Frontend
- **React Native** - Framework per sviluppo mobile
- **Expo** - Piattaforma di sviluppo per applicazioni React Native
- **EAS** - Per Buildare l'app e creare un apk che si aggiorna mentre faccio le modifiche
- **JSX** - Linguaggio di programmazione principale

### Backend
- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web per Node.js
- **JavaScript** - Linguaggio di programmazione backend

### Database
- **MySQL** - Sistema di gestione database relazionale (Aperto con HeidiSQL)
- **XAMPP** – Piattaforma per collegarsi alla porta del database e al server locale

### Librerie e Dipendenze
- Express
- Expo Cli
- React Navigation Native e Native Stack
- react-native-screens react-native-safe-area-context react-native-gesture-handler
- AsyncStorage
- Fix
- metro-runtime
- ngrok per avviare tunnel
- eas-cli

## Istruzioni per Avviare l'Applicazione

### Prerequisiti
- Node.js installato
- Dipendenze installate
- XAMPP avviato (Apache e MySQL attivi)
- HeidiSQL aperto una volta avviato XAMPP
- Expo CLI installato
- App Expo Go installata sul dispositivo mobile (per test)

### Avvio del Sistema

1. **Avvio del Backend:**
   # Dalla cartella principale del progetto
   npm run server

   Il server sarà disponibile su `http://localhost:3000`

2. **Avvio del Frontend:**
   
   **Per utilizzo locale (stessa rete WiFi):**
   # Da un secondo terminale, sempre dalla cartella principale (consiglio di affiancarlo al primo)
   Prima era npm start, ora npx expo start
   
   **Per condivisione esterna (tunnel):**
   # Sempre dal terminale affiancato, al posto di npm start
   npx expo start --tunnel (anche se con il professore abbiamo provato e non sembra funzionare perciò mi ha consigliato Eas)

### Come Accedere all'Applicazione

**Su dispositivo mobile:**
- Scansiona il QR code che appare nel terminale con l'app Expo Go
- L'app si avvierà automaticamente sul tuo dispositivo

**Su browser web:**
- Premi il tasto `w` nel terminale dopo aver avviato npm start
- L'app si aprirà automaticamente nel browser

### Credenziali di Accesso

**Account Amministratore:**
- Username: `paolodoesntmatter`
- Password: `ZenRes2025@` (è un admin di prova se no non direi account e password)

**Account Utente:**
- Gli utenti possono registrarsi liberamente tramite l'interfaccia di registrazione

### Note Tecniche
- Per il tunnel, la prima connessione potrebbe richiedere alcuni secondi
- L'app è ottimizzata sia per dispositivi mobili che per browser web