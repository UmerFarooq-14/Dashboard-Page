// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCLZk2MxDghNDjvPfJta4gCqij_jXccSj0",
  authDomain: "dashboard-89871.firebaseapp.com",
  projectId: "dashboard-89871",
  storageBucket: "dashboard-89871.firebasestorage.app",
  messagingSenderId: "850720013962",
  appId: "1:850720013962:web:80292ed2ad847e20dcf773",
  measurementId: "G-8FQPNS8QJY"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
export {auth,db}
