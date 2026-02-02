import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RegisterScreen from '../src/RegisterScreen';
import LoginScreen from '../src/LoginScreen';
import HomeScreen from '../src/HomeScreen';
import MovieFormScreen from '../src/MovieFormScreen';
import MovieListScreen from '../src/MovieListScreen';

const Stack = createNativeStackNavigator();

export default function StackNavigator({ isAuth }: { isAuth: boolean }) {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: true,
        headerStyle: {
          backgroundColor: '#1a1a2e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerBackTitle: 'Atrás',
        animation: 'slide_from_right'
      }}
    >
   
      <Stack.Screen 
        name="Login" 
        component={LoginScreen} 
        options={{ 
          headerShown: false,
        
          gestureEnabled: !isAuth
        }}
      />
      <Stack.Screen 
        name="Register" 
        component={RegisterScreen} 
        options={{ 
          headerShown: false,
          gestureEnabled: !isAuth
        }}
      />
      
      
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          title: '🎬 Mi Cine',
       
          gestureEnabled: isAuth
        }}
      />
      <Stack.Screen 
        name="MovieForm" 
        component={MovieFormScreen} 
        options={{ 
          title: '➕ Nueva Película',
          gestureEnabled: isAuth
        }}
      />
      <Stack.Screen 
        name="MovieList" 
        component={MovieListScreen} 
        options={{ 
          title: '📋 Mis Películas',
          gestureEnabled: isAuth
        }}
      />
    </Stack.Navigator>
  );
}