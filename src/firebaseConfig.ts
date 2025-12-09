// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
export const firebaseConfig = {
  apiKey: "AIzaSyCHTntZT_4QWzrTLo6YMI_zpSamXPcgZJw",
  authDomain: "e-learning-549db.firebaseapp.com",
  projectId: "e-learning-549db",
  storageBucket: "e-learning-549db.firebasestorage.app",
  messagingSenderId: "421378472648",
  appId: "1:421378472648:web:a38c8d1bc2de9fe3f103fd",
  measurementId: "G-GKBZNJ2GXB"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);