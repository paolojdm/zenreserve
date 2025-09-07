import { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground } from 'react-native';
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from '../components';
import { authAPI, validateLoginForm } from '../utils';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const loginUtente = async () => {
    // Validazione form
    const validation = validateLoginForm(username, password);
    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      Alert.alert("Errore", firstError);
      return;
    }

    try {
      const result = await authAPI.login(username, password);
      
      if (result.success && result.data && result.data.user) {
        await AsyncStorage.setItem("utenteAttivo", JSON.stringify(result.data.user));
        navigation.reset({
          index: 0,
          routes: [{ name: 'Home' }]
        });
      } else {
        Alert.alert("Errore", result.error || "Credenziali non valide");
      }
    } catch (error) {
      Alert.alert("Errore", error.message || "Errore di connessione");
    }
  }

  return (
    <ImageBackground 
      source={{ uri: "https://press.fourseasons.com/content/dam/fourseasons/images/web/WAS/WAS_3053_aspect16x9.jpg/jcr:content/renditions/cq5dam.web.press.722.keepaspectratio.jpeg"}} 
      resizeMode="cover" 
      style={styles.image}
    >
      <View style={styles.container}>
        <View style={styles.loginBox}>
          <Text style={styles.title}>ZenReserve</Text>
          <Text style={styles.subtitle}>Accedi alla tua SPA digitale</Text>
          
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
            placeholder="Password"
            placeholderTextColor="#5a6c7d"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity style={styles.loginButton} onPress={loginUtente}>
            <Text style={styles.buttonText}>Accedi</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.registerLink} 
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.registerText}>
              Non hai un account? <Text style={styles.registerTextBold}>Registrati</Text>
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
    height: 800,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Overlay scuro per leggibilità
    padding: 20,
  },
  loginBox: {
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
    fontSize: 16,
    borderWidth: 2,
    borderColor: '#e0e0e0',
    focusedBorderColor: '#4ecdc4',
  },
  loginButton: {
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
  registerLink: {
    marginTop: 10,
  },
  registerText: {
    color: '#5a6c7d',
    fontSize: 16,
    textAlign: 'center',
  },
  registerTextBold: {
    color: '#4ecdc4',
    fontWeight: 'bold',
  },
});
