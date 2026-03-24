import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyD6RMRQY24xBmRnZ_Oh75Cm1ZQVh4ThyAU",
  authDomain: "sentinelfi.firebaseapp.com",
  projectId: "sentinelfi",
  storageBucket: "sentinelfi.firebasestorage.app",
  messagingSenderId: "660515143248",
  appId: "1:660515143248:web:73c52f9b9b0a5dbf571b55",
  measurementId: "G-KB98X7E7TT"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error) {
    console.error("Firebase Login Error:", error);
    throw error;
  }
};
