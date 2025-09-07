import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';

const TimeSlotPicker = ({ 
  selectedDate, 
  availableSlots = [], 
  onSlotSelect, 
  selectedSlot,
  title = "Seleziona Orario",
  emptyMessage = "Nessun orario disponibile per questa data"
}) => {
  
  if (!selectedDate) {
    return (
      <View style={styles.container}>
        <Text style={styles.placeholderText}>
          📅 Seleziona prima una data dal calendario
        </Text>
      </View>
    );
  }
  
  // Filtra gli orari per la data selezionata
  const slotsForDate = availableSlots.filter(slot => 
    slot.data === selectedDate || slot.data.startsWith(selectedDate)
  );
  
  if (slotsForDate.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.selectedDateText}>
          📅 {formatDisplayDate(selectedDate)}
        </Text>
        <Text style={styles.emptyMessage}>{emptyMessage}</Text>
      </View>
    );
  }
  
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.selectedDateText}>
        📅 {formatDisplayDate(selectedDate)}
      </Text>
      
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.slotsContainer}
      >
        {slotsForDate.map((slot, index) => {
          const isSelected = selectedSlot?.id === slot.id || 
                           (selectedSlot && selectedSlot.orario === slot.orario);
          
          return (
            <TouchableOpacity
              key={slot.id || index}
              style={[
                styles.slotButton,
                isSelected && styles.selectedSlot
              ]}
              onPress={() => onSlotSelect(slot)}
            >
              <Text style={[
                styles.slotText,
                isSelected && styles.selectedSlotText
              ]}>
                🕐 {formatTime(slot.orario)}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

// Funzione helper per formattare la data
const formatDisplayDate = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00');
  const options = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return date.toLocaleDateString('it-IT', options);
};

// Funzione helper per formattare l'orario
const formatTime = (timeStr) => {
  if (!timeStr) return '';
  
  // Se è già in formato HH:MM, mantienilo
  if (timeStr.includes(':') && timeStr.length <= 8) {
    return timeStr.substring(0, 5);
  }
  
  // Se è un oggetto Date o string ISO, estraendo l'orario
  const date = new Date(timeStr);
  if (!isNaN(date.getTime())) {
    return date.toLocaleTimeString('it-IT', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  }
  
  return timeStr;
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#5a6c7d',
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
  
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 8,
  },
  
  selectedDateText: {
    fontSize: 14,
    color: '#ffffffff',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
  
  placeholderText: {
    fontSize: 16,
    color: '#fff',
    backgroundColor: '#5a6c7d',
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
  
  slotsContainer: {
    paddingHorizontal: 5,
  },
  
  slotButton: {
    backgroundColor: 'rgba(78, 205, 196, 0.1)',
    borderWidth: 2,
    borderColor: '#4ecdc4',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    marginHorizontal: 5,
    minWidth: 80,
    alignItems: 'center',
  },
  
  selectedSlot: {
    backgroundColor: '#4ecdc4',
    borderColor: '#4ecdc4',
  },
  
  slotText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#f8f8f8ff',
  },
  
  selectedSlotText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});

export default TimeSlotPicker;