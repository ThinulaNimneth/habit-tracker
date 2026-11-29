import { Habit, HabitInput } from "@/types/habit"
import { getAuth } from "firebase/auth"
import {
    addDoc,
    arrayRemove,
    arrayUnion,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    updateDoc,
    where
} from "firebase/firestore"
import { db } from "./firebase"

const habitCol = collection(db, "habits")
const auth = getAuth()



const mapDoc = (d: any): Habit => {
  const data = d.data()
  return {
    id: d.id,
    userId: data.userId,
    name: data.name,
    repeat: data.repeat,
    reminderEnabled: data.reminderEnabled,
    reminderHour: data.reminderHour,
    reminderMinute: data.reminderMinute,
    notificationIds: data.notificationIds ?? [],
    completedDates: data.completedDates ?? [],
    createdAt: data.createdAt
  }
}


//sve
export const saveHabit = async (input: HabitInput): Promise<Habit> => {
  const user = auth.currentUser
  if (!user) throw new Error("User not authenticated.")

  const data = {
    ...input,
    userId: user.uid,
    completedDates: [],
    createdAt: new Date().toISOString()
  }
  const ref = await addDoc(habitCol, data)
  return { id: ref.id, ...data }
}


//get hbits
export const getAllMyHabits = async (): Promise<Habit[]> => {
  const user = auth.currentUser
  if (!user) throw new Error("User not authenticated.")

  const q = query(habitCol, where("userId", "==", user.uid))
  const snapshot = await getDocs(q)
  return snapshot.docs
    .map(mapDoc)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt)) // newest first
}


//one hbit
export const getHabitById = async (id: string): Promise<Habit | null> => {
  const snap = await getDoc(doc(db, "habits", id))
  return snap.exists() ? mapDoc(snap) : null
}


//update
export const updateHabit = async (id: string, input: Partial<HabitInput>) => {
  await updateDoc(doc(db, "habits", id), input)
}



export const setHabitDone = async (id: string, date: string, done: boolean) => {
  await updateDoc(doc(db, "habits", id), {
    completedDates: done ? arrayUnion(date) : arrayRemove(date)
  })
}



//delete
export const deleteHabit = async (id: string) => {
  await deleteDoc(doc(db, "habits", id))
}
