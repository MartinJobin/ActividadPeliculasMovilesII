import React, { useEffect, useState } from 'react';
import {View,Text,TouchableOpacity,ScrollView,ActivityIndicator,Alert} from 'react-native';
import { signOut } from 'firebase/auth';
import { auth } from '../config/firebaseConfig';
import { getMovies } from '../services/movieService';
import { styles } from '../theme/styles';



interface Movie {
  id: string;
  title: string;
  description?: string;
  genre?: string;
  year?: number;
  completed: boolean;
  createdAt: any;
  updatedAt?: any;
  userId: string;
}

export default function HomeScreen({ navigation }: any) {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const movies: Movie[] = await getMovies();
      const total = movies.length;
      const completed = movies.filter(m => m.completed).length;
      const pending = total - completed;
      
      setStats({ total, completed, pending });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Cerrar sesión',
          style: 'destructive',
          onPress: async () => {
            try { 
              console.log('🔄 Cerrando sesión...');
              await signOut(auth);
              console.log('✅ Sesión cerrada en Firebase');
              console.log('📍 Navegando a Login...');
              
              navigation.reset({
                index: 0,
                routes: [{ name: 'Login' }],
              });
              
              console.log('🎯 Redirección completada');
            } catch (error) {
              console.error('❌ Error al cerrar sesión:', error);
              Alert.alert('Error', 'No se pudo cerrar sesión. Intenta nuevamente.');
            }
          }
        }
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e94560" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcome}>Bienvenido</Text>
        <Text style={styles.email}>{auth.currentUser?.email}</Text>
      </View>

      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>Estadísticas</Text>
        
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.total}</Text>
            <Text style={styles.statLabel}>Total Películas</Text>
          </View>
          
          <View style={[styles.statCard, styles.statCardGreen]}>
            <Text style={styles.statNumber}>{stats.completed}</Text>
            <Text style={styles.statLabel}>Vistas</Text>
          </View>
          
          <View style={[styles.statCard, styles.statCardYellow]}>
            <Text style={styles.statNumber}>{stats.pending}</Text>
            <Text style={styles.statLabel}>Pendientes</Text>
          </View>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => navigation.navigate('MovieForm')}
        >
          <Text style={styles.actionButtonIcon}>➕</Text>
          <Text style={styles.actionButtonTitle}>Agregar Película</Text>
          <Text style={styles.actionButtonSubtitle}>Añade una nueva película a tu colección</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.actionButton, styles.actionButtonSecondary]}
          onPress={() => navigation.navigate('MovieList')}
        >
          <Text style={styles.actionButtonIcon}>📋</Text>
          <Text style={styles.actionButtonTitle}>Ver Todas</Text>
          <Text style={styles.actionButtonSubtitle}>Mira y gestiona tu colección completa</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutButtonText}>Cerrar Sesión</Text>
      </TouchableOpacity>
    </ScrollView>
  );}
