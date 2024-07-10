import { doc, setDoc } from "firebase/firestore";
import firestoreDB from "../firestore";

const setData = (collection: string, id: string, documentObj: object) => {
  return setDoc(doc(firestoreDB, collection, id), documentObj);
};

export default setData;
