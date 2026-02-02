import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBjDy2FJ8HHYx_vmrVOV4NzztVK8N50lN4",
  authDomain: "app-peliculas-c5820.firebaseapp.com",
  projectId: "app-peliculas-c5820",
  storageBucket: "app-peliculas-c5820.appspot.com",
  messagingSenderId: "603179610344",
  appId: "1:603179610344:web:fc3465b9baa37f74f0995d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
