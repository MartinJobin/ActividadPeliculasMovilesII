import React, { useEffect, useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./config/firebaseConfig";
import { View, ActivityIndicator, StatusBar, Text } from "react-native";
import StackNavigator from "./navigator/StackNavigator";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
  
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      console.log('Auth state changed:', currentUser?.email);
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);


  if (loading) {
    return (
      <View style={{ 
        flex: 1, 
        justifyContent: "center", 
        alignItems: "center",
        backgroundColor: '#1a1a2e'
      }}>
        <ActivityIndicator size="large" color="#e94560" />
        <Text style={{ color: '#fff', marginTop: 20, fontSize: 16 }}>
          Cargando...
        </Text>
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <StackNavigator isAuth={!!user} />
    </NavigationContainer>
  );
}