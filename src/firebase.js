// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';

// Your web app's Firebase configuration
// PASTE YOUR FIREBASE CONFIGURATION OBJECT HERE
const firebaseConfig = {
  apiKey: "AIzaSyAGCwekRHWTMrBfNwX1U_BYdIV1sacyq8A",
  authDomain: "chat-app-91da3.firebaseapp.com",
  projectId: "chat-app-91da3",
  storageBucket: "chat-app-91da3.firebasestorage.app",
  messagingSenderId: "1042177607994",
  appId: "1:1042177607994:web:a49dde46b2996df6a7e803"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export services
export const auth = getAuth(app);
export const firestore = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();