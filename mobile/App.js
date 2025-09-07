import { NavigationContainer } from "@react-navigation/native";
import AuthStack from "./navigation/Authstack";
import AdminStack from "./navigation/AdminStack";
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AlertProvider } from './components';
import HomeScreen from './screens/HomeScreen';
import OrariScreen from "./screens/OrariScreen";
import StoricoScreen from "./screens/StoricoScreen";
import LoginScreen from "./screens/LoginScreen";
import RegisterScreen from "./screens/RegisterScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  const [utenteLoggato, setUtenteLoggato] = useState(null);
  const [caricamento, setCaricamento] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  const controllaLogin = async () => {
    const salvato = await AsyncStorage.getItem("utenteAttivo");
    if (salvato) {
      const utente = JSON.parse(salvato);
      console.log("🔍 Utente trovato:", utente); // DEBUG
      setUtenteLoggato(utente);
      setIsAdmin(utente.ruolo === 'admin');
      console.log("🔍 Is Admin:", utente.ruolo === 'admin'); // DEBUG
    } else {
      setUtenteLoggato(null);
      setIsAdmin(false);
    }
    setCaricamento(false);
  };

  useEffect(() => {
    controllaLogin();
    
    // Listener per quando cambia AsyncStorage
    const interval = setInterval(() => {
      controllaLogin();
    }, 1000); // Controlla ogni secondo

    return () => clearInterval(interval);
  }, []);

  if (caricamento) return null;

  console.log("🎯 Stato attuale:", { utenteLoggato: !!utenteLoggato, isAdmin }); // DEBUG

  return (
    <AlertProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {utenteLoggato ? (
            isAdmin ? (
              <Stack.Screen name="AdminApp" component={AdminStack} />
            ) : (
              <>
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Orari" component={OrariScreen} />
                <Stack.Screen name="Storico" component={StoricoScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
              </>
            )
          ) : (
            <Stack.Screen name="Auth" component={AuthStack} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AlertProvider>
  );
}
