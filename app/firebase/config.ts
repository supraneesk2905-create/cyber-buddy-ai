import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "cyberbuddyai2026.firebaseapp.com",
  projectId: "cyberbuddyai2026",
  storageBucket: "cyberbuddyai2026.firebasestorage.app",
  messagingSenderId: "692686949349",
  appId: "1:692686949349:web:71ebfac04e00b7f866fd0c",
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);