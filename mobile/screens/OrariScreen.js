import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, ScrollView } from 'react-native';
import { useState, useEffect } from 'react';
import { Alert, BackButton, CalendarPicker, TimeSlotPicker } from '../components';
import { prenotazioniAPI, formatData, formatOrario } from '../utils';

export default function OrariScreen({ route, navigation }) {
  const { user } = route.params || {};
  const [orari, setOrari] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);

  // Carica orari disponibili al mount del componente
  useEffect(() => {
    caricaOrari();
  }, []);

  const caricaOrari = async () => {
    try {
      const result = await prenotazioniAPI.getOrari();
      
      if (result.success) {
        setOrari(result.data.orari);
      } else {
        Alert.alert('Errore', result.error || 'Errore durante il caricamento degli orari');
      }
    } catch (error) {
      Alert.alert('Errore', error.message || 'Errore di connessione');
    } finally {
      setLoading(false);
    }
  };

  const prenotaOrario = async () => {
    if (!selectedSlot) {
      Alert.alert('Attenzione', 'Seleziona prima un orario dal calendario');
      return;
    }

    if (!user || !user.id) {
      Alert.alert('Errore', 'Devi essere loggato per prenotare');
      return;
    }

    try {
      const result = await prenotazioniAPI.prenota(user.id, selectedSlot.data, selectedSlot.orario);

      if (result.success) {
        Alert.alert(
          'Prenotazione Confermata! 🎉', 
          `Hai prenotato per il ${formatData(selectedSlot.data)} alle ${formatOrario(selectedSlot.orario)}`,
          [
            { 
              text: 'OK', 
              onPress: () => {
                setSelectedDate(null);
                setSelectedSlot(null);
                caricaOrari(); // Ricarica gli orari per aggiornare la disponibilità
              }
            }
          ]
        );
      } else {
        Alert.alert('Errore', result.error || 'Errore durante la prenotazione');
      }
    } catch (error) {
      Alert.alert('Errore', error.message || 'Errore di connessione');
    }
  };

  // Prepara le date disponibili per il calendario
  const getAvailableDates = () => {
    return orari.map(orario => orario.data);
  };

  if (loading) {
    return (
      <ImageBackground 
        source={{ uri: "https://www.lecampsuite.it/wp-content/uploads/2019/06/spa-wellness-padova3-1024x650.jpg" }} 
        resizeMode="cover"
        style={styles.image}
      >
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Caricamento orari disponibili...</Text>
        </View>
      </ImageBackground>
    );
  }

  return (
    <ImageBackground 
      source={{ uri: "https://cdn.blastness.biz/media/1033/top-parco-dei-principi/thumbs/full/1600-Parco-dei-principi-ambienti-spa.jpg" }} 
      resizeMode="cover"
      style={styles.image}
    >
      <ScrollView style={styles.container}>
        <Text style={styles.spacing}></Text>
        
        <BackButton navigation={navigation} />
        
        <Text style={styles.titolo}>ZenReserve</Text>
        <Text style={styles.sottotitolo}>📅 Prenota il tuo trattamento SPA</Text>
        
        {/* Calendario per selezione data */}
        <CalendarPicker 
          onDateSelect={setSelectedDate}
          selectedDate={selectedDate}
          availableDates={getAvailableDates()}
        />
        
        {/* Selezione orari per la data scelta */}
        <TimeSlotPicker 
          selectedDate={selectedDate}
          availableSlots={orari}
          onSlotSelect={setSelectedSlot}
          selectedSlot={selectedSlot}
          title="⏰ Seleziona Orario"
          emptyMessage="Nessun orario disponibile per questa data"
        />
        
        {/* Bottone prenotazione */}
        {selectedSlot && (
          <View style={styles.bookingContainer}>
            <View style={styles.summaryCard}>
              <Text style={styles.summaryTitle}>📋 Riepilogo Prenotazione</Text>
              <Text style={styles.summaryText}>
                📅 Data: {formatData(selectedSlot.data)}
              </Text>
              <Text style={styles.summaryText}>
                🕐 Orario: {formatOrario(selectedSlot.orario)}
              </Text>
            </View>
            
            <TouchableOpacity 
              style={styles.bookButton}
              onPress={prenotaOrario}
            >
              <Text style={styles.bookButtonText}>✨ Prenota Ora ✨</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
    height: 800,
  },
  container: {
    flex: 1,
    paddingTop: 40,
  },
  spacing: {
    height: 10,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#2e4057',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 10,
    textAlign: 'center',
  },
  titolo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#ffffffff',
    textAlign: 'center',
    backgroundColor: '#87c7ffff',
    padding: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    marginHorizontal: 20,
  },
  sottotitolo: {
    fontSize: 16,
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
    backgroundColor: '#5a6c7d',
    padding: 10,
    marginHorizontal: 40,
    borderRadius: 10,
  },
  bookingContainer: {
    marginHorizontal: 20,
    marginVertical: 15,
  },
  summaryCard: {
    backgroundColor: 'rgba(3, 3, 3, 0.95)',
    color: '#fff',
    borderRadius: 15,
    padding: 20,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#e98d16ff',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  summaryTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  summaryText: {
    fontSize: 14,
    color: '#ffffffff',
    marginVertical: 3,
    fontWeight: '500',
  },
  bookButton: {
    backgroundColor: '#4ecdc4',
    padding: 18,
    borderRadius: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  bookButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 50,
  },
});