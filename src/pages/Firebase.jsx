// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBTuhVWMvmZeSTaYKRddLxeZ8FMgxJPzBk",
  authDomain: "auth-23-04-2007.firebaseapp.com",
  projectId: "auth-23-04-2007",
  storageBucket: "auth-23-04-2007.firebasestorage.app",
  messagingSenderId: "149947137792",
  appId: "1:149947137792:web:aa7d2d8c818c5cbd797de5",
  measurementId: "G-EKVPR38XBV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export default app;
