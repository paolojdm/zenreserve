import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';

const BackButton = ({ navigation, style, textStyle }) => {
  if (Platform.OS === 'web') {
    // Su web: pulsante fisso che rimane sempre visibile
    return (
      <View style={styles.webContainer}>
        <TouchableOpacity 
          style={[styles.webBackButton, style]} 
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.webBackButtonText, textStyle]}>⬅️ Torna indietro</Text>
        </TouchableOpacity>
      </View>
    );
  } else {
    // Su mobile: ESATTAMENTE come prima - solo TouchableOpacity normale
    return (
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={[styles.mobileBackButton, textStyle]}>⬅️ Torna indietro</Text>
      </TouchableOpacity>
    );
  }
};

const styles = StyleSheet.create({
  // Stili per web - pulsante sticky
  webContainer: {
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(46, 64, 87, 0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  webBackButton: {
    backgroundColor: '#4ecdc4',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  webBackButtonText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: 'bold',
  },
  
  // Stili per mobile - ESATTAMENTE come gli originali
  mobileBackButton: {
    fontSize: 16,
    color: '#fbfdffff',
    marginBottom: 15,
    marginLeft: 20,
    fontWeight: '500',
  },
});

export default BackButton;