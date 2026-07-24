import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCfQoJHZw5vPg_ptsESHu3XvMMuSoJYBd8",
  authDomain: "ielts-by-tung.firebaseapp.com",
  projectId: "ielts-by-tung",
  storageBucket: "ielts-by-tung.firebasestorage.app",
  messagingSenderId: "274841486794",
  appId: "1:274841486794:web:0cd2d1fe19b1c34ea57b33",
};

const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);

export default app;