// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAeS4ecM_0FUcsch9reWvO7Bd6HEjMrzxA",
  authDomain: "popcorniq.firebaseapp.com",
  projectId: "popcorniq",
  storageBucket: "popcorniq.firebasestorage.app",
  messagingSenderId: "452830506629",
  appId: "1:452830506629:web:58d3cf36d2bbcd39ec03ec",
  measurementId: "G-TYZNJYLKPF",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();
