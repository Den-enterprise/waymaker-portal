// firebase-config.js

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAUwf4UH_T7yNP2yCZ_-SM3aNs4_u1kg5o",
  authDomain: "waymaker-production.firebaseapp.com",
  projectId: "waymaker-production",
  storageBucket: "waymaker-production.firebasestorage.app",
  messagingSenderId: "231218670111",
  appId: "1:231218670111:web:6d26cd220ecc06f916432a",
  measurementId: "G-DVBRSCWLL5"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);