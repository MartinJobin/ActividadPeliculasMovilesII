import React, { useEffect, useState } from 'react';
import {View,Text,TouchableOpacity,ScrollView,Alert,ActivityIndicator,RefreshControl} from 'react-native';
import { getMovies, deleteMovie, toggleMovieComplete } from '../services/movieService';
import { styles } from '../theme/styles';


export default function MovieListScreen({ navigation }: any) {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const moviesData = await getMovies();
      setMovies(moviesData);
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudieron cargar las películas');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadMovies();
  };

  const handleDelete = async (id: string, title: string) => {
    Alert.alert(
      'Eliminar Película',
      `¿Estás seguro de eliminar "${title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMovie(id);
              loadMovies();
            } catch (error: any) {
              Alert.alert('Error', error.message || 'No se pudo eliminar la película');
            }
          }
        }
      ]
    );
  };

  const handleToggleComplete = async (id: string, completed: boolean, title: string) => {
    try {
      await toggleMovieComplete(id, completed);
      Alert.alert(
        'Éxito',
        `"${title}" marcada como ${!completed ? 'vista' : 'pendiente'}`
      );
      loadMovies();
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo actualizar la película');
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp || !timestamp.toDate) return 'Fecha no disponible';
    return timestamp.toDate().toLocaleDateString('es-ES');
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e94560" />
        <Text style={styles.loadingText}>Cargando películas...</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={['#e94560']}
          tintColor="#e94560"
        />
      }
    >
      <View style={styles.header}>
        <Text style={styles.title}>🎬 Mis Películas</Text>
        <Text style={styles.subtitle}>
          {movies.length} película{movies.length !== 1 ? 's' : ''} en tu colección
        </Text>
      </View>

      {movies.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📽️</Text>
          <Text style={styles.emptyTitle}>No hay películas</Text>
          <Text style={styles.emptyText}>
            Comienza agregando tu primera película
          </Text>
          <TouchableOpacity 
            style={styles.emptyButton}
            onPress={() => navigation.navigate('MovieForm')}
          >
            <Text style={styles.emptyButtonText}>Agregar Película</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.moviesList}>
          {movies.map((movie) => (
            <View 
              key={movie.id} 
              style={[
                styles.movieCard,
                movie.completed && styles.movieCardCompleted
              ]}
            >
              <View style={styles.movieHeader}>
                <View style={styles.movieTitleContainer}>
                  <Text style={[
                    styles.movieTitle,
                    movie.completed && styles.movieTitleCompleted
                  ]}>
                    {movie.title}
                  </Text>
                  {movie.year && (
                    <Text style={styles.movieYear}>({movie.year})</Text>
                  )}
                </View>
                <View style={[
                  styles.statusBadge,
                  movie.completed ? styles.statusCompleted : styles.statusPending
                ]}>
                  <Text style={styles.statusText}>
                    {movie.completed ? '✅ VISTA' : '⏳ PENDIENTE'}
                  </Text>
                </View>
              </View>

              {movie.genre && (
                <Text style={styles.movieGenre}>🎭 {movie.genre}</Text>
              )}

              {movie.description && (
                <Text style={styles.movieDescription}>{movie.description}</Text>
              )}

              <Text style={styles.movieDate}>
                📅 Agregada el {formatDate(movie.createdAt)}
              </Text>

              <View style={styles.movieActions}>
                <TouchableOpacity
                  style={[
                    styles.actionButtonMovie,
                    movie.completed ? styles.actionButtonPending : styles.actionButtonComplete
                  ]}
                  onPress={() => handleToggleComplete(movie.id, movie.completed, movie.title)}
                >
                  <Text style={styles.actionButtonMovieText}>
                    {movie.completed ? 'Marcar Pendiente' : 'Marcar Vista'}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButtonMovie, styles.actionButtonDelete]}
                  onPress={() => handleDelete(movie.id, movie.title)}
                >
                  <Text style={styles.actionButtonMovieText}>Eliminar</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}