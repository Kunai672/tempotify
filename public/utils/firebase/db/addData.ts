import { addDoc, collection } from "firebase/firestore";
import firestoreDB from "../firestore";

const addData = (collectionStr: string, documentObj: object) => {
  return addDoc(collection(firestoreDB, collectionStr), documentObj);
};

export default addData;
