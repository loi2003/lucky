// Import the functions you need from the SDKs you need
import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB8xOlJbuVzNfVzsrCn_OxG1Wqkr2YzMe0",
  authDomain: "electronic-feb16.firebaseapp.com",
  projectId: "electronic-feb16",
  storageBucket: "electronic-feb16.firebasestorage.app",
  messagingSenderId: "875920214568",
  appId: "1:875920214568:web:58706e488f49ae760bc31d",
  measurementId: "G-JCC13DWX5N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);