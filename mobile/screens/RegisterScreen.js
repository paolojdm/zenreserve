import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, Keyboard } from "react-native";
import { Alert } from '../components';
import { authAPI, validateRegistrationForm } from '../utils';

export default function RegisterScreen({ navigation }) {
  const [nome, setNome] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const registraUtente = async () => {
    // Validazione form
    const validation = validateRegistrationForm(nome, username, email, password);
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      Alert.alert("Errore", firstError);
      return;
    }

    try {
      const result = await authAPI.register(nome, username, email, password);
      
      if (result.success) {
        
        Keyboard.dismiss();
        
        Alert.alert(
          "Successo", 
          "Registrazione completata con successo!",
          [
            { 
              text: "OK", 
              onPress: () => navigation.navigate('Login')
            }
          ]
        );
        // Reset campi
        setNome("");
        setUsername("");
        setEmail("");
        setPassword("");
      } else {
        Alert.alert("Errore", result.error || "Errore durante la registrazione");
      }
    } catch (error) {
      Alert.alert("Errore", error.message || "Errore di connessione");
    }
  }

  return (
    <ImageBackground 
      source={{ uri: "https://images.lonelyplanetitalia.it/uploads/astana?q=80&p=slider&s=2f5f911584e91b64cd36b243f4615814"}} 
      resizeMode="cover" 
      style={styles.image}
    >
      <View style={styles.container}>
        <View style={styles.registerBox}>
          <Text style={styles.title}>ZenReserve</Text>
          <Text style={styles.subtitle}>Crea il tuo account SPA</Text>

          <TextInput
            style={styles.input}
            placeholder="Nome completo"
            placeholderTextColor="#5a6c7d"
            value={nome}
            onChangeText={setNome}
          />

          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#5a6c7d"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
          />

          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#5a6c7d"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.input}
            placeholder="Password (min. 6 caratteri)"
            placeholderTextColor="#5a6c7d"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.registerButton} onPress={registraUtente}>
            <Text style={styles.buttonText}>Registrati</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.loginLink} 
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.loginText}>
              Hai già un account? <Text style={styles.loginTextBold}>Accedi</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    padding: 20,
  },
  registerBox: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    padding: 30,
    borderRadius: 20,
    width: '100%',
    maxWidth: 350,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2e4057',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#5a6c7d',
    marginBottom: 30,
    textAlign: 'center',
  },
  input: {
    width: '100%',
    backgroundColor: '#f8fcfc',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    fontSize: 13,
    borderWidth: 2,
    borderColor: '#e0e0e0',
  },
  registerButton: {
    backgroundColor: '#4ecdc4',
    padding: 15,
    borderRadius: 10,
    width: '100%',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginLink: {
    marginTop: 10,
  },
  loginText: {
    color: '#5a6c7d',
    fontSize: 16,
    textAlign: 'center',
  },
  loginTextBold: {
    color: '#4ecdc4',
    fontWeight: 'bold',
  },
});
