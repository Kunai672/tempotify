import { getFirestore } from "firebase/firestore";
import firebaseApp from "./firebase";

const app = firebaseApp;
const firestoreDB = getFirestore(app);

export default firestoreDB;
