import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { addMovie } from '../services/movieService';
import { styles } from '../theme/styles';


export default function MovieFormScreen({ navigation }: any) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('');
  const [year, setYear] = useState('');
  const [loading, setLoading] = useState(false);

  const saveMovie = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'El título es requerido');
      return;
    }

    setLoading(true);
    try {
      console.log('Iniciando guardado de película...');
      await addMovie(title, description, genre, year);
      console.log('Película guardada exitosamente');
      
      Alert.alert(
        '¡Éxito!',
        'Película agregada correctamente',
        [{ 
          text: 'OK', 
          onPress: () => {
            // Regresar a la lista después de guardar
            navigation.goBack();
          }
        }]
      );
      
    } catch (error: any) {
      console.error('Error al guardar película:', error);
      Alert.alert('Error', error.message || 'No se pudo agregar la película');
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
          <Text style={styles.title}>🎬 Nueva Película</Text>
          <Text style={styles.subtitle}>Agrega una nueva película a tu colección</Text>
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
                  Guardando...
                </Text>
              </View>
            ) : (
              <Text style={styles.buttonText}>Guardar Película</Text>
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