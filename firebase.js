// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
import { getFirestore, collection, getDocs } from "firebase/firestore";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC7hCDt3Am2Em9p7UZ-zihJzRB-uuT1mf4",
  authDomain: "gestionapprenant-4471b.firebaseapp.com",
  projectId: "gestionapprenant-4471b",
  storageBucket: "gestionapprenant-4471b.firebasestorage.app",
  messagingSenderId: "625472145489",
  appId: "1:625472145489:web:9955405ed04db9c4e39070"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export default db;