import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyApA5g3zW6RsiBMMKlgKEKZ8EbkjhKQ-E4", // 🔁 Browser key ONLY
  authDomain: "echolivemusic-74699.firebaseapp.com",
  projectId: "echolivemusic-74699",
  storageBucket: "echolivemusic-74699.appspot.com",
  messagingSenderId: "937757600096",
  appId: "1:937757600096:web:cf1bc1f14a79e322831605",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
