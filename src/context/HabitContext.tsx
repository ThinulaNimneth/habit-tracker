import { useAuth } from "@/hooks/useAuth"
import {
    deleteHabit as deleteHabitDb,
    getAllMyHabits,
    saveHabit,
    setHabitDone,
    updateHabit as updateHabitDb
} from "@/service/habit.service"
import {
    cancelHabitReminder,
    scheduleHabitReminder
} from "@/service/notification.service"
import { Habit, HabitInput } from "@/types/habit"
import {
    createContext,
    ReactNode,
    useCallback,
    useEffect,
    useMemo,
    useState
} from "react"

interface HabitContextType {
  habits: Habit[]
  loading: boolean 
  error: string | null 
  refresh: () => Promise<void>
  addHabit: (input: HabitInput) => Promise<void>
  editHabit: (habit: Habit, input: HabitInput) => Promise<void>
  removeHabit: (habit: Habit) => Promise<void>
  toggleDone: (habit: Habit, date: string) => Promise<void>
}

export const HabitContext = createContext<HabitContextType>({
  habits: [],
  loading: false,
  error: null,
  refresh: async () => {},
  addHabit: async () => {},
  editHabit: async () => {},
  removeHabit: async () => {},
  toggleDone: async () => {}
})




export const HabitProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth()
  const [habits, setHabits] = useState<Habit[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  //firestore lode
  const refresh = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      setHabits(await getAllMyHabits())
    } catch (e: any) {
      setError(e?.message ?? "Failed to load habits")
    } finally {
      setLoading(false)
    }
  }, [])

  // reload 
  useEffect(() => {
    if (user) refresh()
    else setHabits([]) 
  }, [user, refresh])


  //sve firestore
  const addHabit = useCallback(async (input: HabitInput) => {
    const ids = input.reminderEnabled
      ? await scheduleHabitReminder(
          input.name,
          input.repeat,
          input.reminderHour,
          input.reminderMinute
        )
      : []
    const saved = await saveHabit({ ...input, notificationIds: ids })
    setHabits((prev) => [saved, ...prev])
  }, [])


  //updte stat
  const editHabit = useCallback(async (habit: Habit, input: HabitInput) => {
    await cancelHabitReminder(habit.notificationIds)
    const ids = input.reminderEnabled
      ? await scheduleHabitReminder(
          input.name,
          input.repeat,
          input.reminderHour,
          input.reminderMinute
        )
      : []
    const data = { ...input, notificationIds: ids }
    await updateHabitDb(habit.id, data)
    setHabits((prev) => prev.map((h) => (h.id === habit.id ? { ...h, ...data } : h)))
  }, [])



  //delete
  const removeHabit = useCallback(async (habit: Habit) => {
    await cancelHabitReminder(habit.notificationIds)
    await deleteHabitDb(habit.id)
    setHabits((prev) => prev.filter((h) => h.id !== habit.id))
  }, [])


  //ticking
  const toggleDone = useCallback(async (habit: Habit, date: string) => {
    const wasDone = habit.completedDates.includes(date)
    const apply = (done: boolean) =>
      setHabits((prev) =>
        prev.map((h) =>
          h.id === habit.id
            ? {
                ...h,
                completedDates: done
                  ? [...h.completedDates.filter((d) => d !== date), date]
                  : h.completedDates.filter((d) => d !== date)
              }
            : h
        )
      )
    apply(!wasDone)
    try {
      await setHabitDone(habit.id, date, !wasDone)
    } catch (e) {
      apply(wasDone) 
      throw e
    }
  }, [])



  //preventingg
  const value = useMemo(
    () => ({ habits, loading, error, refresh, addHabit, editHabit, removeHabit, toggleDone }),
    [habits, loading, error, refresh, addHabit, editHabit, removeHabit, toggleDone]
  )

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>
}
