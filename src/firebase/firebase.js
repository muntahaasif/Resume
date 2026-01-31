import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

/// Import the functions you need from the SDKs you need

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBe5y26GladlNrdEZW7ZXbC6_cLG_qzLxw",
  authDomain: "fir-auth-37163.firebaseapp.com",
  projectId: "fir-auth-37163",
  storageBucket: "fir-auth-37163.firebasestorage.app",
  messagingSenderId: "845329771913",
  appId: "1:845329771913:web:6217ca2a586871df420558"
}

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const googleProvider = new GoogleAuthProvider();

export default app;
