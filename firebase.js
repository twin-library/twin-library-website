import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
  initializeFirestore,
  persistentLocalCache,
  persistentMultipleTabManager,
  collection,
  addDoc,
  getDocs,
  getDocsFromCache,
  query,
  where,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocFromCache
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_VX8Oy4VinmYGDmwwqpAPKyA1qW_TQZE",
  authDomain: "twin-library.firebaseapp.com",
  projectId: "twin-library",
  storageBucket: "twin-library.firebasestorage.app",
  messagingSenderId: "20931077413",
  appId: "1:20931077413:web:c0a7dc266587cfadd4a6cc"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

export const db = initializeFirestore(app, {
  localCache: persistentLocalCache({
    tabManager: persistentMultipleTabManager()
  })
});

export {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  collection,
  addDoc,
  getDocs,
  getDocsFromCache,
  query,
  where,
  serverTimestamp,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocFromCache
};
