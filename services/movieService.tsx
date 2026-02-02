import { addDoc, collection, getDocs, deleteDoc, doc, updateDoc, serverTimestamp, getDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebaseConfig';

export interface Movie {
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


export const addMovie = async (title: string, description: string = '', genre: string = '', year: string = '') => {
  try {
    const user = auth.currentUser;
    if (!user || !user.uid) {
      throw new Error('Usuario no autenticado');
    }

    console.log('Guardando película para usuario:', user.uid);
    
    const movieData = {
      title: title.trim(),
      description: description.trim(),
      genre: genre.trim(),
      year: year ? parseInt(year) : new Date().getFullYear(),
      completed: false,
      createdAt: serverTimestamp(),
      userId: user.uid
    };

    console.log('Datos de la película:', movieData);
    
    const moviesCollection = collection(db, 'users', user.uid, 'movies');
    const docRef = await addDoc(moviesCollection, movieData);
    
    console.log('Película guardada con ID:', docRef.id);
    return docRef.id;
    
  } catch (error: any) {
    console.error('Error al guardar película:', error);
    throw new Error(`Error al guardar: ${error.message}`);
  }
};

export const getMovies = async (): Promise<Movie[]> => {
  try {
    const user = auth.currentUser;
    if (!user || !user.uid) {
      console.log('Usuario no autenticado para obtener películas');
      return [];
    }

    console.log('Obteniendo películas para usuario:', user.uid);
    
    const moviesCollection = collection(db, 'users', user.uid, 'movies');
    const snapshot = await getDocs(moviesCollection);
    
    const movies = snapshot.docs.map(doc => {
      const data = doc.data();
      return {
        id: doc.id,
        title: data.title || '',
        description: data.description || '',
        genre: data.genre || '',
        year: data.year || 0,
        completed: data.completed || false,
        createdAt: data.createdAt,
        userId: data.userId || user.uid
      } as Movie;
    });

    console.log(`Encontradas ${movies.length} películas`);
    return movies;
    
  } catch (error: any) {
    console.error('Error al obtener películas:', error);
    throw new Error(`Error al cargar: ${error.message}`);
  }
};


export const getMovieById = async (movieId: string): Promise<Movie | null> => {
  try {
    const user = auth.currentUser;
    if (!user || !user.uid) {
      throw new Error('Usuario no autenticado');
    }

    console.log('Obteniendo película con ID:', movieId);
    
    const movieRef = doc(db, 'users', user.uid, 'movies', movieId);
    const movieDoc = await getDoc(movieRef);
    
    if (movieDoc.exists()) {
      const data = movieDoc.data();
      return {
        id: movieDoc.id,
        title: data.title || '',
        description: data.description || '',
        genre: data.genre || '',
        year: data.year || 0,
        completed: data.completed || false,
        createdAt: data.createdAt,
        userId: data.userId || user.uid
      } as Movie;
    }
    
    console.log('Película no encontrada');
    return null;
    
  } catch (error: any) {
    console.error('Error al obtener película por ID:', error);
    throw new Error(`Error al cargar: ${error.message}`);
  }
};


export const deleteMovie = async (id: string) => {
  const user = auth.currentUser;
  if (!user || !user.uid) throw new Error('Usuario no autenticado');

  await deleteDoc(doc(db, 'users', user.uid, 'movies', id));
};


export const updateMovie = async (id: string, updates: Partial<Movie>) => {
  const user = auth.currentUser;
  if (!user || !user.uid) throw new Error('Usuario no autenticado');

  await updateDoc(doc(db, 'users', user.uid, 'movies', id), {
    ...updates,
    updatedAt: serverTimestamp()
  });
};


export const toggleMovieComplete = async (id: string, completed: boolean) => {
  await updateMovie(id, { completed: !completed });
};