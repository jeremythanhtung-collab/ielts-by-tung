import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

import app from "../firebase/firebase";

const db = getFirestore(app);

export async function getTests(bookId) {
  const q = query(
    collection(db, "tests"),
    where("bookId", "==", bookId)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}

export async function addTest(bookId, name) {
  await addDoc(collection(db, "tests"), {
    bookId,
    name,
  });
}