import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, ScrollView } from 'react-native';

// Componente Calendar Web (card personalizzate)
const WebCalendar = ({ onDateSelect, selectedDate, availableDates = [], currentMonth, onMonthChange }) => {
  // Genera giorni del mese
  const generateCalendarDays = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    
    const days = [];
    
    // Giorni vuoti all'inizio
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }
    
    // Giorni del mese
    for (let day = 1; day <= lastDay.getDate(); day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const hasAvailableSlots = availableDates.some(date => date.startsWith(dateStr));
      
      days.push({
        day,
        dateStr,
        hasAvailableSlots,
        isToday: dateStr === new Date().toISOString().split('T')[0],
        isSelected: dateStr === selectedDate
      });
    }
    
    return days;
  };
  
  const monthNames = [
    'Gennaio', 'Febbraio', 'Marzo', 'Aprile', 'Maggio', 'Giugno',
    'Luglio', 'Agosto', 'Settembre', 'Ottobre', 'Novembre', 'Dicembre'
  ];
  
  const weekDays = ['Dom', 'Lun', 'Mar', 'Mer', 'Gio', 'Ven', 'Sab'];
  
  const days = generateCalendarDays();

  return (
    <View style={styles.webCalendarContainer}>
      {/* Header mese */}
      <View style={styles.monthHeader}>
        <TouchableOpacity 
          style={styles.monthButton}
          onPress={() => onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1))}
        >
          <Text style={styles.monthButtonText}>‹</Text>
        </TouchableOpacity>
        
        <Text style={styles.monthTitle}>
          {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
        </Text>
        
        <TouchableOpacity 
          style={styles.monthButton}
          onPress={() => onMonthChange(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1))}
        >
          <Text style={styles.monthButtonText}>›</Text>
        </TouchableOpacity>
      </View>
      
      {/* Giorni della settimana */}
      <View style={styles.weekDaysRow}>
        {weekDays.map((day, index) => (
          <Text key={index} style={styles.weekDayText}>{day}</Text>
        ))}
      </View>
      
      {/* Griglia calendario */}
      <View style={styles.calendarGrid}>
        {days.map((dayData, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.dayButton,
              !dayData && styles.emptyDay,
              dayData?.hasAvailableSlots && styles.availableDay,
              dayData?.isSelected && styles.selectedDay,
              dayData?.isToday && styles.todayDay
            ]}
            onPress={() => dayData?.hasAvailableSlots && onDateSelect(dayData.dateStr)}
            disabled={!dayData || !dayData.hasAvailableSlots}
          >
            {dayData && (
              <Text style={[
                styles.dayText,
                dayData.hasAvailableSlots && styles.availableDayText,
                dayData.isSelected && styles.selectedDayText,
                dayData.isToday && styles.todayDayText
              ]}>
                {dayData.day}
              </Text>
            )}
            {dayData?.hasAvailableSlots && <View style={styles.availableDot} />}
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

// Componente Calendar Android (nativo)
const AndroidCalendar = ({ onDateSelect, selectedDate, availableDates = [] }) => {
  // Per ora uso una versione semplificata, poi si integra con react-native-calendars
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  return (
    <View style={styles.androidCalendarContainer}>
      <Text style={styles.nativeCalendarTitle}>📅 Seleziona Data</Text>
      <Text style={styles.nativeCalendarNote}>
        Calendario nativo Android sarà disponibile dopo l'installazione di react-native-calendars
      </Text>
      
      {/* Fallback temporaneo - usa la versione web anche su Android fino all'installazione */}
      <WebCalendar 
        onDateSelect={onDateSelect}
        selectedDate={selectedDate}
        availableDates={availableDates}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
      />
    </View>
  );
};

// Componente principale CalendarPicker
const CalendarPicker = ({ onDateSelect, selectedDate, availableDates = [] }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  if (Platform.OS === 'web') {
    return (
      <WebCalendar 
        onDateSelect={onDateSelect}
        selectedDate={selectedDate}
        availableDates={availableDates}
        currentMonth={currentMonth}
        onMonthChange={setCurrentMonth}
      />
    );
  } else {
    return (
      <AndroidCalendar 
        onDateSelect={onDateSelect}
        selectedDate={selectedDate}
        availableDates={availableDates}
      />
    );
  }
};

const styles = StyleSheet.create({
  // Stili Web Calendar
  webCalendarContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  
  monthHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  
  monthButton: {
    backgroundColor: '#4ecdc4',
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  
  monthButtonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  
  monthTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
  },
  
  weekDaysRow: {
    flexDirection: 'row',
    marginBottom: 10,
  },
  
  weekDayText: {
    flex: 1,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '600',
    color: '#5a6c7d',
    paddingVertical: 8,
  },
  
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  
  dayButton: {
    width: '14.28%', // 7 giorni per settimana
    aspectRatio: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
    borderRadius: 8,
    position: 'relative',
  },
  
  emptyDay: {
    // Spazio vuoto per giorni precedenti
  },
  
  availableDay: {
    backgroundColor: 'rgba(78, 205, 196, 0.1)',
    borderWidth: 1,
    borderColor: '#4ecdc4',
  },
  
  selectedDay: {
    backgroundColor: '#4ecdc4',
  },
  
  todayDay: {
    backgroundColor: 'rgba(233, 141, 22, 0.2)',
    borderWidth: 2,
    borderColor: '#e98d16ff',
  },
  
  dayText: {
    fontSize: 14,
    color: '#5a6c7d',
  },
  
  availableDayText: {
    color: '#2e4057',
    fontWeight: '600',
  },
  
  selectedDayText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  
  todayDayText: {
    fontWeight: 'bold',
    color: '#e98d16ff',
  },
  
  availableDot: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#4ecdc4',
  },
  
  // Stili Android Calendar
  androidCalendarContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 15,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  
  nativeCalendarTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 10,
  },
  
  nativeCalendarNote: {
    fontSize: 12,
    color: '#5a6c7d',
    textAlign: 'center',
    marginBottom: 15,
    fontStyle: 'italic',
  },
});

export default CalendarPicker;