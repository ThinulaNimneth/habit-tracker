import { HabitContext } from "@/context/HabitContext"
import { useContext } from "react"


export const useHabits = () => {
    const context = useContext(HabitContext)
    if (!context){
        throw new Error("usehabit should used within habitprovider")
    }
    return context
}