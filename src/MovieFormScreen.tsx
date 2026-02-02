import React, { useState, useEffect } from 'react';
import {View,Text,TextInput,TouchableOpacity,Alert,ScrollView,KeyboardAvoidingView,Platform,ActivityIndicator} from 'react-native';
import { addMovie, getMovieById, updateMovie } from '../services/movieService';
import { styles } from '../theme/styles';
import { useRoute } from '@react-navigation/native';

export default function MovieFormScreen({ navigation }: any) {
  const route = useRoute();
const movieId = (route.params as any)?.movieId;
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (movieId) {
      loadMovieForEdit();
    }
  }, [movieId]);

  const loadMovieForEdit = async () => {
    setLoading(true);
    try {
      console.log('Cargando película para editar:', movieId);
      const movie = await getMovieById(movieId);
      
      if (movie) {
        setTitle(movie.title || '');
        setDescription(movie.description || '');
        setGenre(movie.genre || '');
        setYear(movie.year?.toString() || '');
        setIsEditing(true);
      }
    } catch (error) {
      console.error('Error cargando película:', error);
      Alert.alert('Error', 'No se pudo cargar la película para editar');
    } finally {
      setLoading(false);
    }
  };

  const saveMovie = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El título es requerido');
      return;
    }

    setLoading(true);
    try {
      console.log(isEditing ? 'Editando película...' : 'Agregando película...');
      
      if (isEditing && movieId) {
        await updateMovie(movieId, {
          title,
          description,
          genre,
          year: year ? parseInt(year) : undefined
        });
        console.log('Película editada exitosamente');
      } else {
        await addMovie(title, description, genre, year);
        console.log('Película agregada exitosamente');
      }
      
      Alert.alert(
        '¡Éxito!',
        isEditing ? 'Película actualizada correctamente' : 'Película agregada correctamente',
        [{ 
          text: 'OK', 
          onPress: () => {
            navigation.goBack();
          }
        }]
      );
      
    } catch (error: any) {
      console.error('Error al guardar película:', error);
      Alert.alert('Error', error.message || 'No se pudo guardar la película');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEditing ? '✏️ Editar Película' : '🎬 Nueva Película'}
          </Text>
          <Text style={styles.subtitle}>
            {isEditing ? 'Modifica los datos de tu película' : 'Agrega una nueva película a tu colección'}
          </Text>
        </View>

        <View style={styles.formContainer}>
          <View style={styles.inputContainer}>
            <Text style={styles.label}>Título *</Text>
            <TextInput
              placeholder="Ej: El Padrino"
              placeholderTextColor="#888"
              style={styles.input}
              value={title}
              onChangeText={setTitle}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Género</Text>
            <TextInput
              placeholder="Ej: Drama, Acción, Comedia"
              placeholderTextColor="#888"
              style={styles.input}
              value={genre}
              onChangeText={setGenre}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Año</Text>
            <TextInput
              placeholder="Ej: 1972"
              placeholderTextColor="#888"
              style={styles.input}
              value={year}
              onChangeText={setYear}
              keyboardType="numeric"
              maxLength={4}
              editable={!loading}
            />
          </View>

          <View style={styles.inputContainer}>
            <Text style={styles.label}>Descripción</Text>
            <TextInput
              placeholder="Describe la película..."
              placeholderTextColor="#888"
              style={[styles.input, styles.textArea]}
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              textAlignVertical="top"
              editable={!loading}
            />
          </View>

          <TouchableOpacity 
            style={[styles.saveButton, loading && styles.buttonDisabled]} 
            onPress={saveMovie}
            disabled={loading}
          >
            {loading ? (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ActivityIndicator color="#fff" />
                <Text style={[styles.buttonText, { marginLeft: 10 }]}>
                  {isEditing ? 'Actualizando...' : 'Guardando...'}
                </Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>
                {isEditing ? 'Actualizar Película' : 'Guardar Película'}
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity 
            style={[styles.cancelButton, loading && { opacity: 0.5 }]}
            onPress={() => navigation.goBack()}
            disabled={loading}
          >
            <Text style={styles.cancelButtonText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}