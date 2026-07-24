import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";

import app from "../firebase/firebase";

const db = getFirestore(app);

export async function getBooks() {
  const snapshot = await getDocs(collection(db, "books"));

  return snapshot.docs.map((item) => ({
    id: item.id,
    ...item.data(),
  }));
}

export async function addBook(title, skill) {
  await addDoc(collection(db, "books"), {
    title,
    skill,
  });
}

export async function deleteBook(id) {
  await deleteDoc(doc(db, "books", id));
}