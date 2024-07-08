// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCjvi8iv2epzlx0vHn7tmdf5XlYxvFwfVI",
  authDomain: "tempotify-90884.firebaseapp.com",
  projectId: "tempotify-90884",
  storageBucket: "tempotify-90884.appspot.com",
  messagingSenderId: "476148177702",
  appId: "1:476148177702:web:410fbf3ed9ca584c5d7fe7",
  measurementId: "G-K4SN55KTSV",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;

export { analytics };
