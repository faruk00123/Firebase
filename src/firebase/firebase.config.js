// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhNg_TZbMofq4PAXXzdW9ZsUYmI83MLlI",
  authDomain: "learn-firebase-ac8de.firebaseapp.com",
  projectId: "learn-firebase-ac8de",
  storageBucket: "learn-firebase-ac8de.firebasestorage.app",
  messagingSenderId: "636002411903",
  appId: "1:636002411903:web:c61b2fbdf4c3197594a64a"
};

// Initialize Firebase
const ami = initializeApp(firebaseConfig);

export default ami;