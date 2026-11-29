import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
// @ts-ignore 
import { getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

//firebase 
const firebaseConfig = {
  apiKey: "AIzaSyACDFZEp-d8MKY9pLwnaxrvntGV45Tb_HI",
  authDomain: "habit-tracker-49de2.firebaseapp.com",
  projectId: "habit-tracker-49de2",
  storageBucket: "habit-tracker-49de2.firebasestorage.app",
  messagingSenderId: "198079019491",
  appId: "1:198079019491:web:253d531213b6b8d9d3c8d6",
  measurementId: "G-YY3HDTCSJ0"
};

const app = initializeApp(firebaseConfig)

//log in keep sfter close
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
})

export const db = getFirestore(app)
