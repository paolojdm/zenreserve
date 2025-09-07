import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import OrariScreen from "../screens/OrariScreen";
import StoricoScreen from "../screens/StoricoScreen";

const Stack = createNativeStackNavigator();

export default function AuthStack() {
    return (
        <Stack.Navigator 
            initialRouteName="Login"
            screenOptions={{
                headerStyle: {
                    backgroundColor: '#e98d16ff',
                },
                headerTintColor: '#2e4057',
                headerTitleStyle: {
                    fontWeight: 'bold',
                },
                headerShown: false
            }}
        >
            <Stack.Screen 
                name="Login" 
                component={LoginScreen} 
                options={{ title: 'ZenReserve - Login' }}
            />
            <Stack.Screen 
                name="Register" 
                component={RegisterScreen} 
                options={{ title: 'ZenReserve - Registrazione' }}
            />
            <Stack.Screen 
                name="Home" 
                component={HomeScreen} 
                options={{ title: 'ZenReserve - Home' }}
            />
            <Stack.Screen 
                name="Orari" 
                component={OrariScreen} 
                options={{ title: 'ZenReserve - Orari Disponibili' }}
            />
            <Stack.Screen 
                name="Storico" 
                component={StoricoScreen} 
                options={{ title: 'ZenReserve - Storico Prenotazioni' }}
            />
        </Stack.Navigator>
    )
}