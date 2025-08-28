// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBxnr0ZAPv174edn2Tc0fiHoJMfhzxCBJk",
  authDomain: "todo-ai-app-46873.firebaseapp.com",
  projectId: "todo-ai-app-46873",
  storageBucket: "todo-ai-app-46873.firebasestorage.app",
  messagingSenderId: "378913629193",
  appId: "1:378913629193:web:be662d16e0281715b604d8",
  measurementId: "G-XGNJGYFREH"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
