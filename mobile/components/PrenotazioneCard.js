import { View, Text, StyleSheet } from 'react-native';

export default function PrenotazioneCard({ prenotazione, showUserInfo = true }) {
    
    const formatData = (dataString) => {
        const data = new Date(dataString);
        return data.toLocaleDateString('it-IT');
    };

    const formatOrario = (orarioString) => {
        return orarioString.substring(0, 5); // Prende solo HH:MM
    };

    const formatDataPrenotazione = (dataString) => {
        const data = new Date(dataString);
        return data.toLocaleDateString('it-IT') + ' alle ' + 
               data.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <View style={styles.card}>
            <View style={styles.headerCard}>
                <Text style={styles.dataPrenotazione}>📅 {formatData(prenotazione.data)}</Text>
                <Text style={styles.orarioPrenotazione}>🕐 {formatOrario(prenotazione.orario)}</Text>
            </View>
            
            {showUserInfo && (
                <>
                    <View style={styles.dettagliContainer}>
                        <Text style={styles.dettaglioLabel}>Cliente:</Text>
                        <Text style={styles.dettaglioValore}>{prenotazione.nome}</Text>
                    </View>
                    
                    <View style={styles.dettagliContainer}>
                        <Text style={styles.dettaglioLabel}>Email:</Text>
                        <Text style={styles.dettaglioValore}>{prenotazione.email}</Text>
                    </View>
                </>
            )}
            
            <View style={styles.dettagliContainer}>
                <Text style={styles.dettaglioLabel}>Prenotato il:</Text>
                <Text style={styles.dettaglioValoreSmall}>
                    {formatDataPrenotazione(prenotazione.created_at)}
                </Text>
            </View>
            
            <View style={styles.statusContainer}>
                <Text style={styles.statusText}>✅ Confermata</Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#ffffffff',
        padding: 20,
        borderRadius: 15,
        marginBottom: 15,
        borderLeftWidth: 5,
        borderLeftColor: '#4ecdc4',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.15,
        shadowRadius: 6,
        elevation: 4,
    },
    headerCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
        paddingBottom: 10,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(46, 64, 87, 0.2)',
    },
    dataPrenotazione: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e4057',
    },
    orarioPrenotazione: {
        fontSize: 16,
        fontWeight: '600',
        color: '#2e4057',
    },
    dettagliContainer: {
        flexDirection: 'row',
        marginBottom: 8,
        alignItems: 'center',
    },
    dettaglioLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#2e4057',
        minWidth: 90,
    },
    dettaglioValore: {
        fontSize: 14,
        color: '#5a6c7d',
        flex: 1,
        fontWeight: '500',
    },
    dettaglioValoreSmall: {
        fontSize: 12,
        color: '#5a6c7d',
        flex: 1,
    },
    statusContainer: {
        marginTop: 10,
        paddingTop: 10,
        borderTopWidth: 1,
        borderTopColor: 'rgba(46, 64, 87, 0.2)',
        alignItems: 'center',
    },
    statusText: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#4ecdc4',
    },
});
