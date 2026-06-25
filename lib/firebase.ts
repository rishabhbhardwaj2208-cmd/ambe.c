import { getApp, getApps, initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDQcP0MTYuTmGC5zNkoNWbO9FG7pj7fivg",
  authDomain: "ambeshwari-ma-am.firebaseapp.com",
  projectId: "ambeshwari-ma-am",
  storageBucket: "ambeshwari-ma-am.firebasestorage.app",
  messagingSenderId: "718529171922",
  appId: "1:718529171922:web:21142c518acc19867c380b",
  measurementId: "G-1N2LC46XCV",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);
