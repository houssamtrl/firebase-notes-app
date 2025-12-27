import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyAFY3OyYpvQxDe7Dk1edF-iAYNzVV8b5uU",
  authDomain: "monappfirebase-7d867.firebaseapp.com",
  projectId: "monappfirebase-7d867",
  storageBucket: "monappfirebase-7d867.appspot.com", 
  messagingSenderId: "451297392844",
  appId: "1:451297392844:web:00474711d6284eaedcea69"

};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
