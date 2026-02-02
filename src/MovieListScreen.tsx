import React, { useState, useEffect } from 'react';
import {View,Text,FlatList,TouchableOpacity,Alert,StyleSheet,ActivityIndicator} from 'react-native';
import { getMovies, deleteMovie } from '../services/movieService';

interface Movie {
  id: string;
  title: string;
  description?: string;
  genre?: string;
  year?: number;
  completed: boolean;
  createdAt: any;
  userId: string;
}

export default function MovieListScreen({ navigation }: any) {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const moviesData = await getMovies();
      setMovies(moviesData);
    } catch (error) {
      console.error('Error cargando películas:', error);
      Alert.alert('Error', 'No se pudieron cargar las películas');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (movieId: string, movieTitle: string) => {
    Alert.alert(
      'Eliminar Película',
      `¿Estás seguro de eliminar "${movieTitle}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteMovie(movieId);
              Alert.alert('Éxito', 'Película eliminada');
              loadMovies(); // Recargar lista
            } catch (error) {
              console.error('Error eliminando:', error);
              Alert.alert('Error', 'No se pudo eliminar la película');
            }
          }
        }
      ]
    );
  };

  const renderMovieItem = ({ item }: { item: Movie }) => (
    <View style={styles.movieCard}>
      <View style={styles.movieInfo}>
        <Text style={styles.movieTitle}>{item.title}</Text>
        
        <View style={styles.movieDetails}>
          {item.genre && (
            <Text style={styles.movieGenre}>{item.genre}</Text>
          )}
          {item.year && (
            <Text style={styles.movieYear}>• {item.year}</Text>
          )}
        </View>
        
        {item.description && (
          <Text style={styles.movieDescription} numberOfLines={2}>
            {item.description}
          </Text>
        )}
      </View>
      
      <View style={styles.movieActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => navigation.navigate('MovieForm', { movieId: item.id })}
        >
          <Text style={styles.buttonText}>✏️ Editar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => handleDelete(item.id, item.title)}
        >
          <Text style={styles.buttonText}>🗑️ Eliminar</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#e94560" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🎬 Mis Películas</Text>
        <Text style={styles.headerSubtitle}>
          {movies.length} película{movies.length !== 1 ? 's' : ''} en tu colección
        </Text>
      </View>

      {movies.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No hay películas</Text>
          <Text style={styles.emptySubtext}>
            ¡Presiona "+" para agregar tu primera película!
          </Text>
        </View>
      ) : (
        <FlatList
          data={movies}
          renderItem={renderMovieItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    backgroundColor: '#16213e',
    borderBottomWidth: 1,
    borderBottomColor: '#0f3460',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#a0a0c0',
  },
  listContainer: {
    padding: 15,
  },
  movieCard: {
    backgroundColor: '#16213e',
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#0f3460',
  },
  movieInfo: {
    marginBottom: 15,
  },
  movieTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  movieDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  movieGenre: {
    color: '#e94560',
    fontSize: 14,
    fontWeight: '600',
  },
  movieYear: {
    color: '#888',
    fontSize: 14,
    marginLeft: 8,
  },
  movieDescription: {
    color: '#ccc',
    fontSize: 14,
    lineHeight: 20,
  },
  movieActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  editButton: {
    backgroundColor: '#0f3460',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: '#e94560',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
    fontWeight: 'bold',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#888',
    textAlign: 'center',
  },
});