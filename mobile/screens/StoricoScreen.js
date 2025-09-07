import { View, Text, FlatList, StyleSheet, TouchableOpacity, ImageBackground } from 'react-native';
import { useState, useEffect } from 'react';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert, PrenotazioneCard, BackButton } from '../components';
import { prenotazioniAPI } from '../utils';

export default function StoricoScreen({ navigation }) {

  const [prenotazioni, setPrenotazioni] = useState([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    caricaStorico();
  }, []);

  const caricaStorico = async () => {
    try {
      // Recupera i dati dell'utente da AsyncStorage
      const utenteString = await AsyncStorage.getItem("utenteAttivo");
      if (!utenteString) {
        Alert.alert("Errore", "Sessione scaduta");
        navigation.navigate('Auth');
        return;
      }

      const utente = JSON.parse(utenteString);
      setUser(utente);

      // Chiamata API per recuperare le prenotazioni
      const result = await prenotazioniAPI.getStorico(utente.id);
      
      if (result.success) {
        setPrenotazioni(result.data.prenotazioni);
      } else {
        Alert.alert('Errore', result.error || 'Errore durante il caricamento dello storico');
      }
    } catch (error) {
      Alert.alert('Errore', error.message || 'Errore di connessione');
    } finally {
      setLoading(false);
    }
  };

  const renderPrenotazioneItem = ({ item }) => (
    <PrenotazioneCard prenotazione={item} showUserInfo={true} />
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Caricamento storico...</Text>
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
      
      <Text style={styles.titolo}>ZenReserve</Text>
      <Text style={styles.sottotitolo}>📋 Le tue prenotazioni</Text>

      {prenotazioni.length === 0 ? (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>😔 Non hai ancora effettuato prenotazioni</Text>
          <Text style={styles.noDataSubtext}>Prenota il tuo primo appuntamento SPA!</Text>
          
          <TouchableOpacity 
            style={styles.prenotaButton} 
            onPress={() => navigation.navigate('Orari')}
          >
            <Text style={styles.prenotaButtonText}>📅 Prenota ora</Text>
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
          />
        </>
      )}
    </View>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
  },
  spacing: {
    height: 10,
  },
  backButton: {
    fontSize: 16,
    color: '#2e4057',
    marginBottom: 15,
    fontWeight: '500',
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
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sottotitolo: {
    fontSize: 16,
    color: '#ecececff',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: '500',
  },
  conteggioText: {
    fontSize: 14,
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#87c7ffff',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#2e4057',
  },
  listContainer: {
    paddingBottom: 20,
  },
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  noDataText: {
    fontSize: 20,
    color: '#eeeeeeff',
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '600',
  },
  noDataSubtext: {
    fontSize: 16,
    color: '#f5f5f5ff',
    textAlign: 'center',
    marginBottom: 30,
  },
  prenotaButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  prenotaButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  }
});
