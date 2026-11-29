import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth"
import { auth } from "./firebase"

//regis
export const register = async (name: string, email: string, password: string) => {
  const userCred = await createUserWithEmailAndPassword(auth, email, password)
  if (name) await updateProfile(userCred.user, { displayName: name })
  return userCred.user
}

//login
export const login = async (email: string, password: string) => {
  const userCred = await signInWithEmailAndPassword(auth, email, password)
  return userCred.user
}

//logout
export const logout = async () => {
  await signOut(auth)
}
