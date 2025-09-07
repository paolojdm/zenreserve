import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl, ImageBackground } from 'react-native';
import { Alert, BackButton } from '../components';
import { adminAPI, prenotazioniAPI } from '../utils/api';

export default function AdminPrenotazioniScreen({ navigation }) {
  const [prenotazioni, setPrenotazioni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadPrenotazioni();
  }, []);

  const loadPrenotazioni = async () => {
    try {
      const result = await adminAPI.getAllPrenotazioni();
      
      if (result.success) {
        setPrenotazioni(result.data.prenotazioni);
      } else {
        console.error('❌ Errore caricamento prenotazioni:', result.error);
        setPrenotazioni([]);
      }
    } catch (error) {
      console.error('💥 Errore connessione prenotazioni:', error);
      setPrenotazioni([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const deletePrenotazione = (id, clienteNome, data, orario) => {
    Alert.alert(
      "Elimina Prenotazione",
      `Sei sicuro di voler eliminare la prenotazione di ${clienteNome} per il ${formatData(data)} alle ${formatOrario(orario)}?`,
      [
        { text: "Annulla", style: "cancel" },
        {
          text: "Elimina",
          style: "destructive",
          onPress: async () => {
            try {
              const result = await adminAPI.deletePrenotazione(id);
              
              if (result.success) {
                Alert.alert('Successo', 'Prenotazione eliminata');
                loadPrenotazioni();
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

  const formatDataPrenotazione = (dataString) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('it-IT') + ' alle ' + data.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  };

  const renderPrenotazioneItem = ({ item }) => (
    <View style={styles.prenotazioneCard}>
      <View style={styles.headerCard}>
        <Text style={styles.dataPrenotazione}>📅 {formatData(item.data)}</Text>
        <Text style={styles.orarioPrenotazione}>🕐 {formatOrario(item.orario)}</Text>
      </View>
      
      <View style={styles.dettagliContainer}>
        <Text style={styles.dettaglioLabel}>Cliente:</Text>
        <Text style={styles.dettaglioValore}>{item.nome}</Text>
      </View>
      
      <View style={styles.dettagliContainer}>
        <Text style={styles.dettaglioLabel}>Username:</Text>
        <Text style={styles.dettaglioValore}>@{item.username}</Text>
      </View>
      
      <View style={styles.dettagliContainer}>
        <Text style={styles.dettaglioLabel}>Email:</Text>
        <Text style={styles.dettaglioValore}>{item.email}</Text>
      </View>
      
      <View style={styles.dettagliContainer}>
        <Text style={styles.dettaglioLabel}>Prenotato il:</Text>
        <Text style={styles.dettaglioValoreSmall}>{formatDataPrenotazione(item.created_at)}</Text>
      </View>
      
      {/* Tasto Elimina allargato */}
      <TouchableOpacity 
        style={styles.deleteButtonFullWidth}
        onPress={() => deletePrenotazione(item.id, item.nome, item.data, item.orario)}
      >
        <Text style={styles.deleteButtonText}>🗑️ Elimina Prenotazione</Text>
      </TouchableOpacity>
    </View>
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadPrenotazioni();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Caricamento prenotazioni...</Text>
      </View>
    );
  }

  return (
    <ImageBackground 
      source={{ uri: "https://i.pinimg.com/564x/a6/f3/10/a6f310381804bd8b08b3f7bdd8d38d19.jpg"}} 
      resizeMode="cover" 
      style={styles.image}
    >
      <View style={styles.container}>
        <Text style={styles.spacing}></Text>
        
        <BackButton navigation={navigation} />
        
        <Text style={styles.titolo}>📋 Admin - Gestione Prenotazioni</Text>
        <Text style={styles.sottotitolo}>Tutte le prenotazioni SPA</Text>

        {prenotazioni.length === 0 ? (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>📭 Nessuna prenotazione trovata</Text>
            <TouchableOpacity style={styles.refreshButton} onPress={loadPrenotazioni}>
              <Text style={styles.refreshButtonText}>🔄 Ricarica</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.conteggioText}>
              {prenotazioni.length} {prenotazioni.length === 1 ? 'prenotazione trovata' : 'prenotazioni trovate'}
            </Text>
            
            <FlatList
              data={prenotazioni}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderPrenotazioneItem}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.listContainer}
              refreshControl={
                <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
              }
            />
          </>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
    zIndex: -1
  },
  container: {
    flex: 1,
    paddingTop: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#2e4057',
  },
  spacing: {
    height: 10,
  },
  backButton: {
    fontSize: 16,
    color: '#2e4057',
    marginBottom: 15,
    marginLeft: 20,
  },
  titolo: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#ffffffff',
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
    color: '#f7f7f7ff',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  conteggioText: {
    fontSize: 14,
    color: '#f5f5f5ff',
    textAlign: 'center',
    marginVertical: 15,
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  prenotazioneCard: {
    backgroundColor: 'rgba(14, 14, 14, 0.95)',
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
    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
  },
  dataPrenotazione: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f3f3f3ff',
  },
  orarioPrenotazione: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffffff',
  },
  dettagliContainer: {
    flexDirection: 'row',
    marginBottom: 8,
    alignItems: 'center',
  },
  dettaglioLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ffffffff',
    minWidth: 90,
  },
  dettaglioValore: {
    fontSize: 14,
    color: '#ffffffff',
    flex: 1,
    fontWeight: '500',
  },
  dettaglioValoreSmall: {
    fontSize: 12,
    color: '#f1f1f1ff',
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    gap: 10,
  },
  deleteButtonFullWidth: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  editButton: {
    backgroundColor: '#f39c12',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  editButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  deleteButton: {
    backgroundColor: '#e74c3c',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 100,
  },
  noDataText: {
    fontSize: 20,
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 20,
    fontWeight: '600',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    padding: 15,
    borderRadius: 10,
  },
  refreshButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 25,
    paddingVertical: 12,
    borderRadius: 10,
  },
  refreshButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
