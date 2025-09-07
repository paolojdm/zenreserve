import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl, ImageBackground } from 'react-native';
import { Alert, BackButton } from '../components';
import { adminAPI } from '../utils/api';

export default function AdminUtentiScreen({ navigation }) {
  const [utenti, setUtenti] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadUtenti();
  }, []);

  const loadUtenti = async () => {
    try {
      const result = await adminAPI.getAllUtenti();
      
      if (result.success) {
        setUtenti(result.data.utenti);
      } else {
        console.error('❌ Errore caricamento utenti:', result.error);
        setUtenti([]);
      }
    } catch (error) {
      console.error('💥 Errore connessione utenti:', error);
      setUtenti([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const formatDataRegistrazione = (dataString) => {
    const data = new Date(dataString);
    return data.toLocaleDateString('it-IT') + ' alle ' + data.toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' });
  };

  const renderUtenteItem = ({ item }) => (
    <View style={styles.utenteCard}>
      <View style={styles.headerCard}>
        <Text style={styles.nomeUtente}>👤 {item.nome}</Text>
        <View style={styles.ruoloBadge}>
          <Text style={styles.ruoloText}>{item.ruolo}</Text>
        </View>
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
        <Text style={styles.dettaglioLabel}>ID Utente:</Text>
        <Text style={styles.dettaglioValore}>#{item.id}</Text>
      </View>
      
      <View style={styles.dettagliContainer}>
        <Text style={styles.dettaglioLabel}>Registrato il:</Text>
        <Text style={styles.dettaglioValoreSmall}>{formatDataRegistrazione(item.created_at)}</Text>
      </View>
      
      <View style={styles.statusContainer}>
        <Text style={styles.statusText}>✅ Attivo</Text>
      </View>
    </View>
  );

  const onRefresh = () => {
    setRefreshing(true);
    loadUtenti();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Caricamento utenti...</Text>
      </View>
    );
  }

  return (
    <ImageBackground 
      source={{ uri: "https://images.lonelyplanetitalia.it/uploads/astana?q=80&p=slider&s=2f5f911584e91b64cd36b243f4615814"}} 
      resizeMode="cover" 
      style={styles.image}
    >
      <View style={styles.container}>
        <Text style={styles.spacing}></Text>
        
        <BackButton navigation={navigation} />
        
        <Text style={styles.titolo}>👥 Admin - Gestione Utenti</Text>
        <Text style={styles.sottotitolo}>Tutti gli utenti registrati</Text>

        {utenti.length === 0 ? (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>👤 Nessun utente trovato</Text>
            <TouchableOpacity style={styles.refreshButton} onPress={loadUtenti}>
              <Text style={styles.refreshButtonText}>🔄 Ricarica</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <Text style={styles.conteggioText}>
              {utenti.length} {utenti.length === 1 ? 'utente registrato' : 'utenti registrati'}
            </Text>
            
            <FlatList
              data={utenti}
              keyExtractor={(item) => item.id.toString()}
              renderItem={renderUtenteItem}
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
    color: '#fafcffff',
    textAlign: 'center',
    marginBottom: 20,
    fontStyle: 'italic',
  },
  conteggioText: {
    fontSize: 14,
    color: '#fafcffff',
    textAlign: 'center',
    marginVertical: 15,
    fontStyle: 'italic',
    fontWeight: 'bold',
  },
  listContainer: {
    padding: 20,
    paddingBottom: 100,
  },
  utenteCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    borderLeftWidth: 5,
    borderLeftColor: '#3498db',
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
  nomeUtente: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    flex: 1,
  },
  ruoloBadge: {
    backgroundColor: '#3498db',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ruoloText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
    textTransform: 'uppercase',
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
    color: '#27ae60',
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
