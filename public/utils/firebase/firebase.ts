import { initializeApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyCjvi8iv2epzlx0vHn7tmdf5XlYxvFwfVI",
  authDomain: "tempotify-90884.firebaseapp.com",
  projectId: "tempotify-90884",
  storageBucket: "tempotify-90884.appspot.com",
  messagingSenderId: "476148177702",
  appId: "1:476148177702:web:410fbf3ed9ca584c5d7fe7",
  measurementId: "G-K4SN55KTSV",
};

const app = initializeApp(firebaseConfig);
const analytics = isSupported().then((yes) => (yes ? getAnalytics(app) : null));

export default app;

export { analytics };
