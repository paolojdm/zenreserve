import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Modal, ImageBackground, ScrollView } from 'react-native';
import { Alert, BackButton, CalendarPicker, TimeSlotPicker } from '../components';
import { adminAPI, prenotazioniAPI } from '../utils/api';

export default function AdminOrariScreen({ navigation }) {
  const [orari, setOrari] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [nuovoOrario, setNuovoOrario] = useState('');

  useEffect(() => {
    loadOrari();
  }, []);

  const loadOrari = async () => {
    try {
      const result = await prenotazioniAPI.getOrari();
      
      if (result.success) {
        setOrari(result.data.orari);
      } else {
        console.error('❌ Errore caricamento orari:', result.error);
        setOrari([]);
      }
    } catch (error) {
      console.error('💥 Errore connessione orari:', error);
      setOrari([]);
    } finally {
      setLoading(false);
    }
  };

  const aggiungiOrario = async () => {
    if (!selectedDate) {
      Alert.alert('Errore', 'Seleziona prima una data dal calendario');
      return;
    }

    if (!nuovoOrario) {
      Alert.alert('Errore', 'Inserisci un orario');
      return;
    }

    if (!/^\d{2}:\d{2}$/.test(nuovoOrario)) {
      Alert.alert('Errore', 'Formato orario non valido (usa HH:MM)');
      return;
    }

    try {
      const result = await adminAPI.addOrario(selectedDate, nuovoOrario);
      
      if (result.success) {
        Alert.alert('Successo', 'Orario aggiunto correttamente');
        setModalVisible(false);
        setNuovoOrario('');
        loadOrari();
      } else {
        Alert.alert('Errore', result.error || 'Errore durante aggiunta orario');
      }
    } catch (error) {
      Alert.alert('Errore', 'Errore di connessione');
    }
  };

  const eliminaOrario = (orario) => {
    Alert.alert(
      "Elimina Orario",
      `Sei sicuro di voler eliminare l'orario delle ${formatOrario(orario.orario)} del ${formatData(orario.data)}?`,
      [
        { text: "Annulla", style: "cancel" },
        {
          text: "Elimina",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await adminAPI.deleteOrario(orario.id);
              
              if (result.success) {
                Alert.alert('Successo', 'Orario eliminato');
                loadOrari();
              } else {
                Alert.alert('Errore', result.error || 'Errore eliminazione');
              }
            } catch (error) {
              Alert.alert('Errore', 'Errore di connessione');
            }
          }
        }
      ]
    );
  };

  const formatData = (dataString) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('it-IT');
  };

  const formatOrario = (orarioString) => {
    return orarioString.substring(0, 5);
  };

  // Prepara le date disponibili per il calendario (tutte le date con orari)
  const getAvailableDates = () => {
    return orari.map(orario => orario.data);
  };

  // Ottieni orari per la data selezionata
  const getOrariForDate = () => {
    if (!selectedDate) return [];
    return orari.filter(orario => orario.data === selectedDate);
  };

  if (loading) {
    return (
      <ImageBackground 
        source={{ uri: "https://cdn.blastness.biz/media/1033/top-parco-dei-principi/thumbs/full/1600-Parco-dei-principi-ambienti-spa.jpg" }} 
        resizeMode="cover"
        style={styles.image}
      >
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Caricamento orari...</Text>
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
        
        <Text style={styles.titolo}>⏰ Admin - Gestione Orari</Text>
        <Text style={styles.sottotitolo}>📅 Gestisci orari SPA per data</Text>

        {/* Calendario per selezione data */}
        <CalendarPicker 
          onDateSelect={setSelectedDate}
          selectedDate={selectedDate}
          availableDates={getAvailableDates()}
        />

        {/* Bottone per aggiungere orario */}
        {selectedDate && (
          <View style={styles.actionContainer}>
            <TouchableOpacity 
              style={styles.addButton}
              onPress={() => setModalVisible(true)}
            >
              <Text style={styles.addButtonText}>➕ Aggiungi Orario per {formatData(selectedDate)}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Lista orari per la data selezionata */}
        <AdminTimeSlots 
          selectedDate={selectedDate}
          availableSlots={getOrariForDate()}
          onSlotDelete={eliminaOrario}
        />

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Modal per aggiunta orario */}
      <Modal
        visible={modalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>➕ Aggiungi Nuovo Orario</Text>
            <Text style={styles.modalSubtitle}>
              Data selezionata: {selectedDate && formatData(selectedDate)}
            </Text>
            
            <TextInput
              style={styles.input}
              placeholder="Orario (es: 14:30)"
              value={nuovoOrario}
              onChangeText={setNuovoOrario}
              maxLength={5}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={styles.cancelButton}
                onPress={() => {
                  setModalVisible(false);
                  setNuovoOrario('');
                }}
              >
                <Text style={styles.cancelButtonText}>Annulla</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={styles.confirmButton}
                onPress={aggiungiOrario}
              >
                <Text style={styles.confirmButtonText}>Aggiungi</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ImageBackground>
  );
}

// Componente per mostrare gli orari dell'admin con bottone elimina
const AdminTimeSlots = ({ selectedDate, availableSlots, onSlotDelete }) => {
  if (!selectedDate) {
    return (
      <View style={styles.adminSlotsContainer}>
        <Text style={styles.placeholderText}>
          📅 Seleziona una data dal calendario per gestire gli orari
        </Text>
      </View>
    );
  }

  if (availableSlots.length === 0) {
    return (
      <View style={styles.adminSlotsContainer}>
        <Text style={styles.adminSlotsTitle}>⏰ Orari per {formatData(selectedDate)}</Text>
        <Text style={styles.emptyMessage}>Nessun orario configurato per questa data</Text>
      </View>
    );
  }

  return (
    <View style={styles.adminSlotsContainer}>
      <Text style={styles.adminSlotsTitle}>⏰ Orari per {formatData(selectedDate)}</Text>
      <Text style={styles.slotsCount}>{availableSlots.length} orari configurati</Text>
      
      <View style={styles.adminSlotsList}>
        {availableSlots.map((slot, index) => (
          <View key={slot.id || index} style={styles.adminSlotItem}>
            <Text style={styles.adminSlotTime}>🕐 {formatOrario(slot.orario)}</Text>
            <TouchableOpacity 
              style={styles.deleteSlotButton}
              onPress={() => onSlotDelete(slot)}
            >
              <Text style={styles.deleteSlotText}>🗑️</Text>
            </TouchableOpacity>
          </View>
        ))}
      </View>
    </View>
  );
};

// Funzioni helper
const formatData = (dataString) => {
  const data = new Date(dataString);
  return data.toLocaleDateString('it-IT');
};

const formatOrario = (orarioString) => {
  return orarioString.substring(0, 5);
};

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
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
    fontSize: 16,
    color: '#2e4057',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 10,
  },
  titolo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#fefeffff',
    textAlign: 'center',
    backgroundColor: '#e98d16ff',
    padding: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 5,
    marginHorizontal: 20,
  },
  sottotitolo: {
    fontSize: 16,
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
    backgroundColor: 'rgba(97, 97, 97, 0.8)',
    padding: 10,
    marginHorizontal: 40,
    borderRadius: 10,
  },
  actionContainer: {
    marginHorizontal: 20,
    marginVertical: 15,
  },
  addButton: {
    backgroundColor: '#4ecdc4',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  adminSlotsContainer: {
    backgroundColor: '#504949ff',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  adminSlotsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 8,
  },
  slotsCount: {
    fontSize: 14,
    color: '#5a6c7d',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  placeholderText: {
    fontSize: 16,
    color: '#fafcffff',
    backgroundColor: '#504949ff',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 20,
  },
  emptyMessage: {
    fontSize: 14,
    color: '#e98d16ff',
    textAlign: 'center',
    fontStyle: 'italic',
    paddingVertical: 15,
  },
  adminSlotsList: {
    gap: 10,
  },
  adminSlotItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(78, 205, 196, 0.1)',
    padding: 12,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#4ecdc4',
  },
  adminSlotTime: {
    fontSize: 16,
    color: '#2e4057',
    fontWeight: '600',
  },
  deleteSlotButton: {
    backgroundColor: '#e74c3c',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  deleteSlotText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  bottomSpacing: {
    height: 50,
  },
  
  // Stili Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 25,
    width: '85%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 8,
  },
  modalSubtitle: {
    fontSize: 14,
    color: '#5a6c7d',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  input: {
    borderWidth: 2,
    borderColor: '#4ecdc4',
    borderRadius: 10,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 15,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#e74c3c',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#4ecdc4',
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});