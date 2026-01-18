import {initializeApp} from 'firebase/app'
import {getAuth} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'


const firebaseConfig = {
    apiKey: "AIzaSyAl2fpvye4X1CPzf5ZkwADMPQuIdCecrYY",
    authDomain: "blog-9a0ef.firebaseapp.com",
    projectId: "blog-9a0ef",
    storageBucket: "blog-9a0ef.firebasestorage.app",
    messagingSenderId: "565223548119",
    appId: "1:565223548119:web:8d46132ef6f263cb4dbc92"
  };

  // Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);