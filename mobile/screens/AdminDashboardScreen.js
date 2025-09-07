import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, RefreshControl, ImageBackground } from 'react-native';
import { Alert } from '../components';
import { adminAPI } from '../utils/api';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdminDashboardScreen({ navigation }) {
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    // Delay di 1 secondo per dare tempo al database di essere pronto
    const timer = setTimeout(() => {
      loadDashboardStats();
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const loadDashboardStats = async () => {
    try {
      console.log('🔄 Caricando statistiche dashboard...');
      const result = await adminAPI.getDashboardStats();
      console.log('📊 Risultato API dashboard:', result);
      
      if (result.success) {
        setStats(result.data.stats);
      } else {
        console.error('❌ Errore API dashboard:', result.error);
        // Gestione silenziosa - mostra statistiche vuote invece di alert
        setStats({
          totalPrenotazioni: 0,
          totalUtenti: 0, 
          prenotazioniOggi: 0,
          orariDisponibili: 0
        });
      }
    } catch (error) {
      console.error('💥 Errore catch dashboard:', error);
      // Gestione silenziosa - mostra statistiche vuote invece di alert
      setStats({
        totalPrenotazioni: 0,
        totalUtenti: 0,
        prenotazioniOggi: 0, 
        orariDisponibili: 0
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout Admin",
      "Sei sicuro di voler uscire?",
      [
        { text: "Annulla", style: "cancel" },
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

  const onRefresh = () => {
    setRefreshing(true);
    loadDashboardStats();
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Caricamento dashboard...</Text>
      </View>
    );
  }

  return (
    <ImageBackground 
      source={{ uri: "https://images.pexels.com/photos/3101547/pexels-photo-3101547.jpeg" }} 
      resizeMode="cover" 
      style={styles.image}
    >
      <ScrollView 
        style={styles.container}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
      <View style={styles.header}>
        <Text style={styles.title}>🛠️ Admin Dashboard</Text>
        <Text style={styles.subtitle}>ZenReserve Management</Text>
      </View>

      {/* Statistiche */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalPrenotazioni || 0}</Text>
          <Text style={styles.statLabel}>Prenotazioni Totali</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.totalUtenti || 0}</Text>
          <Text style={styles.statLabel}>Utenti Registrati</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.prenotazioniOggi || 0}</Text>
          <Text style={styles.statLabel}>Prenotazioni Oggi</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.orariDisponibili || 0}</Text>
          <Text style={styles.statLabel}>Orari Disponibili</Text>
        </View>
      </View>

      {/* Messaggio informativo se tutto è vuoto */}
      {(stats.totalPrenotazioni === 0 && stats.totalUtenti === 0 && stats.prenotazioniOggi === 0) && (
        <View style={styles.emptyStateContainer}>
          <Text style={styles.emptyStateTitle}>🌟 Benvenuto nella tua SPA!</Text>
          <Text style={styles.emptyStateText}>
            Il sistema è pronto. I clienti possono iniziare a registrarsi e prenotare.
          </Text>
        </View>
      )}

      {/* Menu Azioni */}
      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.navigate('AdminPrenotazioni')}
        >
          <Text style={styles.menuButtonText}>📋 Gestisci Prenotazioni</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.navigate('AdminUtenti')}
        >
          <Text style={styles.menuButtonText}>👥 Gestisci Utenti</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuButton}
          onPress={() => navigation.navigate('AdminOrari')}
        >
          <Text style={styles.menuButtonText}>⏰ Gestisci Orari</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutButtonText}>🚪 Logout Admin</Text>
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
    height: 800,
  },
  container: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f7fa',
  },
  loadingText: {
    fontSize: 16,
    color: '#2e4057',
  },
  header: {
    backgroundColor: '#2e4057',
    padding: 30,
    paddingTop: 50,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#4ecdc4',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#fff',
    width: '48%',
    padding: 20,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4ecdc4',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#5a6c7d',
    textAlign: 'center',
  },
  menuContainer: {
    padding: 20,
  },
  menuButton: {
    backgroundColor: '#4ecdc4',
    padding: 18,
    borderRadius: 15,
    marginBottom: 15,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  menuButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  logoutButton: {
    backgroundColor: '#e74c3c',
    padding: 15,
    borderRadius: 15,
    marginTop: 20,
    alignItems: 'center',
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  emptyStateContainer: {
    backgroundColor: '#fff',
    margin: 20,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#4ecdc4',
    borderStyle: 'dashed',
  },
  emptyStateTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e4057',
    marginBottom: 10,
    textAlign: 'center',
  },
  emptyStateText: {
    fontSize: 16,
    color: '#5a6c7d',
    textAlign: 'center',
    lineHeight: 22,
  },
});
