import { doc, getDoc } from "firebase/firestore";
import firestoreDB from "../firestore";

const getData = async (collection: string, id: string) => {
  const docFromDB = await getDoc(doc(firestoreDB, collection, id));

  if (docFromDB && docFromDB.exists()) {
    return docFromDB.data();
  } else {
    return null;
  }
};

export default getData;
