import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  query,
  where,
  serverTimestamp,
} from "firebase/firestore";

import app from "../firebase/firebase";

const db = getFirestore(app);
const TESTS_COLLECTION = "tests";

export async function publishTest(payload) {
  const docRef = await addDoc(collection(db, TESTS_COLLECTION), {
    ...payload,
    published: true,
    createdAt: serverTimestamp(),
  });

  return docRef.id;
}

export async function getPublishedTestsBySkill(skill) {
  const q = query(
    collection(db, TESTS_COLLECTION),
    where("published", "==", true),
    where("skill", "==", skill)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
}