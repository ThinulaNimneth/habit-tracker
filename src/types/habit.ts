export type RepeatType = "daily" | "weekdays"

export interface Habit {
  id: string 
  userId: string 
  name: string
  repeat: RepeatType
  reminderEnabled: boolean 
  reminderHour: number 
  reminderMinute: number 
  notificationIds: string[] 
  completedDates: string[] 
  createdAt: string 
}

export type HabitInput = Omit<Habit, "id" | "userId" | "createdAt" | "completedDates">