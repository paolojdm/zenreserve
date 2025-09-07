import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ImageBackground, TouchableOpacity, ScrollView } from 'react-native';
import ServicesGallery from '../components/ServicesGallery';
import { Alert } from '../components';
import AsyncStorage from "@react-native-async-storage/async-storage";


const image = { uri: "https://images.pexels.com/photos/3101547/pexels-photo-3101547.jpeg" };

export default function HomeScreen({ navigation }) {
  const [user, setUser] = useState(null);
  const [nomeUtente, setNomeUtente] = useState("");

  useEffect(() => {
    const caricaUtente = async () => {
      const utenteString = await AsyncStorage.getItem("utenteAttivo");
      if (utenteString) {
        const utente = JSON.parse(utenteString);
        setUser(utente);
        // Mostra username o nome come fallback
        setNomeUtente(utente.username || utente.nome);
      }
    };
    caricaUtente();
  }, []);

  const vaiAOrari = () => {
    if (!user) {
      Alert.alert("Errore", "Sessione scaduta, effettua nuovamente il login");
      navigation.navigate('Login');
      return;
    }
    navigation.navigate('Orari', { user: user });
  }

  const eseguiLogout = () => {
    console.log("Logout Premuto")
    Alert.alert(
      "Logout",
      "Sei sicuro di voler uscire?",
      [
        {
          text: "Annulla",
          style: "cancel"
        },
        {
          text: "Sì, esci",
          onPress: async () => {
            await AsyncStorage.removeItem("utenteAttivo");
            // Non navigate manualmente - l'App.js gestirà il cambio stack automaticamente
          }
        }
      ]
    );
  };

  return (
    <ImageBackground source={image} resizeMode="cover" style={styles.image}>

      <ScrollView>   
          <Text style={styles.appTitle}>ZenReserve</Text>
          <Text style={styles.spaSubtitle}>✨ HIGH TECH SPA ✨</Text>

          <View style={styles.welcomeBox}>
            <Text style={styles.description}>
              <Text style={styles.welcomeText}>
            Benvenuto {nomeUtente ? `@${nomeUtente}!\n` : '!\n'}
          </Text>
            Rilassati e prenota il tuo momento di pace. 
            La nostra SPA tecnologica ti offre un'esperienza unica di benessere.
          </Text>

          <View style={styles.servicesContainer}>
            <ServicesGallery />
          </View>

          <TouchableOpacity style={styles.prenotaButton} onPress={vaiAOrari}>
            <Text style={styles.prenotaButtonText}>📅 Prenota il tuo orario</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.storicoButton} 
            onPress={() => navigation.navigate('Storico')}
          >
            <Text style={styles.storicoButtonText}>📋 Le tue prenotazioni</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.logoutButton} onPress={eseguiLogout}>
            <Text style={styles.logoutButtonText}>🚪 Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}
const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
    zIndex: -1
  },
  welcomeBox: {
    padding: 30,
    borderRadius: 20,
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#ffffffff',
    marginTop: 40,
    textAlign: 'center',
  },
  spaSubtitle: {
    fontSize: 18,
    color: '#ffffffff',
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: '600',
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#265daaff',
    marginBottom: 15,
    textAlign: 'center',
  },
  description: {
    backgroundColor: "#f8fcfc",
    fontSize: 16,
    color: '#0066ffff',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 22,
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: '#4ecdc4',
  },
  servicesContainer: {
    backgroundColor: '#f8fcfc',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    marginBottom: 25,
    borderLeftWidth: 4,
    borderLeftColor: '#4ecdc4',
  },
  servicesTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: '#0066ffff',
    marginBottom: 10,
    textAlign: 'center',
  },
  serviceItem: {
    fontSize: 14,
    color: '#0066ffff',
    marginBottom: 5,
    paddingLeft: 10,
  },
  prenotaButton: {
    backgroundColor: '#4ecdc4',
    padding: 18,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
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
  storicoButton: {
    backgroundColor: '#f8fcfc',
    padding: 15,
    borderRadius: 15,
    width: '100%',
    alignItems: 'center',
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#4ecdc4',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  storicoButtonText: {
    color: '#4ecdc4',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#e98d16ff',
    padding: 12,
    borderRadius: 10,
    width: '60%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#2e4057',
  },
  logoutButtonText: {
    color: '#2e4057',
    fontSize: 16,
    fontWeight: '600',
  },
});
