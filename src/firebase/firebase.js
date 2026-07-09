import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyABtUR7LpCpWqpJrCCgMckYo2QPCJsEu2o",
  authDomain: "portofolio-72a5a.firebaseapp.com",
  projectId: "portofolio-72a5a",
  storageBucket: "portofolio-72a5a.firebasestorage.app",
  messagingSenderId: "331298555400",
  appId: "1:331298555400:web:70fff8d4fe344d6f6173bd",
  measurementId: "G-34Q8QBLNYS",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Firestore
export const db = getFirestore(app);

// Analytics (opsional)
isSupported().then((supported) => {
  if (supported) {
    getAnalytics(app);
  }
});

export default app;