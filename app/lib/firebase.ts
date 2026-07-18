import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";


const firebaseConfig = {
  apiKey: "AIzaSyD9g6oOZYkZpqu_JWuSXjJoHMS5YoyfFgs",
  authDomain: "cyberbuddyai2026.firebaseapp.com",
  projectId: "cyberbuddyai2026",
  storageBucket: "cyberbuddyai2026.firebasestorage.app",
  messagingSenderId: "692686949349",
  appId: "1:692686949349:web:70957ad8a3ecd3a466fd0c",
};


const app = getApps().length
  ? getApp()
  : initializeApp(firebaseConfig);


export const db = getFirestore(app);

export const auth = getAuth(app);