

import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";
import { getAuth } from "firebase/auth";   

const firebaseConfig = {
  apiKey: "AIzaSyBOsKK4v6_TyHcr2uqLmxEY_kMFVJhGhdw",
  authDomain: "learnwithme-a8fd1.firebaseapp.com",
  databaseURL: "https://learnwithme-a8fd1-default-rtdb.firebaseio.com",
  projectId: "learnwithme-a8fd1",
  storageBucket: "learnwithme-a8fd1.firebasestorage.app",
  messagingSenderId: "623904749390",
  appId: "1:623904749390:web:e86e6ad7d5be530043501f",
  measurementId: "G-XHTM6R2D6M"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);