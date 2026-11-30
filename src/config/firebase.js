import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBUsaY4BEGt8NmBagwoqNH3kM7qQHxLU-Y",
  authDomain: "mastershub-learn.firebaseapp.com",
  projectId: "mastershub-learn",
  storageBucket: "mastershub-learn.firebasestorage.app",
  messagingSenderId: "556700810008",
  appId: "1:556700810008:web:9f4d6d5125ebee71123c6d",
  measurementId: "G-4ZPF41S05P"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);