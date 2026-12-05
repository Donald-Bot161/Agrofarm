import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCjN8ixjhAbyoIGpM5W6yrC54FmUCuPo58",
    authDomain: "agrofarm-7d23e.firebaseapp.com",
    projectId: "agrofarm-7d23e",
    storageBucket: "agrofarm-7d23e.firebasestorage.app",
    messagingSenderId: "271436016603",
    appId: "1:271436016603:web:8cc0eefdbb59a0b29415fe"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);