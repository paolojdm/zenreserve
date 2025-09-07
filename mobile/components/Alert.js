import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal, Platform } from 'react-native';
import { Alert as RNAlert } from 'react-native';

// State globale per gestire gli alert
let globalAlertState = {
  isVisible: false,
  title: '',
  message: '',
  buttons: [],
  setAlert: null
};

// Componente Alert personalizzato per web
const WebAlert = ({ isVisible, title, message, buttons, onClose }) => {
  if (!isVisible) return null;

  return (
    <Modal
      visible={isVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.alertContainer}>
          <Text style={styles.alertTitle}>{title}</Text>
          <Text style={styles.alertMessage}>{message}</Text>
          
          <View style={styles.buttonContainer}>
            {buttons.map((button, index) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.alertButton,
                  button.style === 'cancel' && styles.cancelButton,
                  index === buttons.length - 1 && styles.lastButton
                ]}
                onPress={() => {
                  onClose();
                  if (button.onPress) button.onPress();
                }}
              >
                <Text style={[
                  styles.buttonText,
                  button.style === 'cancel' && styles.cancelButtonText
                ]}>
                  {button.text}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>
    </Modal>
  );
};

// Provider per gestire lo state degli alert
export const AlertProvider = ({ children }) => {
  const [alertState, setAlertState] = useState({
    isVisible: false,
    title: '',
    message: '',
    buttons: []
  });

  // Registra la funzione per aggiornare lo state
  globalAlertState.setAlert = setAlertState;

  const closeAlert = () => {
    setAlertState(prev => ({ ...prev, isVisible: false }));
  };

  return (
    <>
      {children}
      <WebAlert
        isVisible={alertState.isVisible}
        title={alertState.title}
        message={alertState.message}
        buttons={alertState.buttons}
        onClose={closeAlert}
      />
    </>
  );
};

// Funzione Alert universale
export const Alert = {
  alert: (title, message, buttons = [{ text: 'OK' }]) => {
    if (Platform.OS === 'web') {
      // Su web usa il nostro componente personalizzato
      if (globalAlertState.setAlert) {
        globalAlertState.setAlert({
          isVisible: true,
          title,
          message,
          buttons
        });
      }
    } else {
      // Su mobile usa Alert nativo
      RNAlert.alert(title, message, buttons);
    }
  }
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  alertContainer: {
    backgroundColor: '#fff',
    borderRadius: 15,
    padding: 25,
    minWidth: 300,
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  alertTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2e4057',
    textAlign: 'center',
    marginBottom: 15,
  },
  alertMessage: {
    fontSize: 16,
    color: '#5a6c7d',
    textAlign: 'center',
    marginBottom: 25,
    lineHeight: 22,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  alertButton: {
    flex: 1,
    backgroundColor: '#4ecdc4',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginLeft: 10,
  },
  lastButton: {
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: '#e0e0e0',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  cancelButtonText: {
    color: '#5a6c7d',
  },
});
