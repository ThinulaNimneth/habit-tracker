import { Habit } from "@/types/habit"

//dtes
export const toDateStr = (d: Date = new Date()): string => {
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, "0")
  const day = String(d.getDate()).padStart(2, "0")
  return `${y}-${m}-${day}`
}

export const todayStr = () => toDateStr(new Date())


//suppose the dte chk
export const isScheduledOn = (habit: Habit, date: Date): boolean => {
  if (habit.repeat === "daily") return true
  const day = date.getDay()  
  return day >= 1 && day <= 5
}


//strek
export const calcStreak = (habit: Habit): number => {
  const done = new Set(habit.completedDates)
  const cursor = new Date()
  let streak = 0

  if (!done.has(toDateStr(cursor))) cursor.setDate(cursor.getDate() - 1)


  for (let i = 0; i < 365; i++) {
    if (!isScheduledOn(habit, cursor)) {
      cursor.setDate(cursor.getDate() - 1) 
      continue
    }
    if (done.has(toDateStr(cursor))) {
      streak++
      cursor.setDate(cursor.getDate() - 1)
    } else break
  }
  return streak
}


//lst 7dtes
export const getLast7Days = (): { date: string; label: string }[] => {
  const names = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]
  const result = []
  for (let i = 6; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    result.push({ date: toDateStr(d), label: names[d.getDay()] })
  }
  return result
}



export const formatTime = (hour: number, minute: number): string => {
  const h12 = hour % 12 === 0 ? 12 : hour % 12
  const ampm = hour < 12 ? "AM" : "PM"
  return `${h12}:${String(minute).padStart(2, "0")} ${ampm}`
}
