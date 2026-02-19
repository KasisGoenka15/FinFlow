import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "AIzaSyBMkDOZC2Uz6v0QEeuWq1zOG-P8cLksp_M",
  authDomain: "pepproject-c003c.firebaseapp.com",
  databaseURL: "https://pepproject-c003c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pepproject-c003c",
  storageBucket: "pepproject-c003c.firebasestorage.app",
  messagingSenderId: "1085258418656",
  appId: "1:1085258418656:web:4fbb86bf1e3b20b1474385",
  measurementId: "G-JZMDVCJFLE"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const auth = getAuth(app);
export default app;
