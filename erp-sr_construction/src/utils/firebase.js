// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCs9iOjlrvndayfNqoK2Dc81u8f1qx4ZGc",
  authDomain: "srconstructions-8d31d.firebaseapp.com",
  projectId: "srconstructions-8d31d",
  storageBucket: "srconstructions-8d31d.firebasestorage.app",
  messagingSenderId: "333028603638",
  appId: "1:333028603638:web:d8fc5395e1627eb94a9ed7",
  measurementId: "G-108GLNX2SD",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth();
