import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyB_VxVbFYoo4oQm0lZfoayb4YqY6RRyMDA",
  authDomain: "fir-1-ec281.firebaseapp.com",
  databaseURL: "https://fir-1-ec281-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "fir-1-ec281",
  storageBucket: "fir-1-ec281.firebasestorage.app",
  messagingSenderId: "485487452608",
  appId: "1:485487452608:web:2f603c5bb2b85fdf72a825",
  measurementId: "G-ZG31JYNMMR"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);