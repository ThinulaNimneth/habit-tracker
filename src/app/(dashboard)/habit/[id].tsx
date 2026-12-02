import PrimaryButton from "@/components/PrimaryButton"
import { useHabits } from "@/hooks/useHabits"
import { useLoader } from "@/hooks/useLoader"
import { calcStreak, formatTime, getLast7Days, todayStr } from "@/utils/date"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Alert, Text, View } from "react-native"

//dynmic rout
const HabitDetailScreen = () => {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id: string }>()
  const { habits, toggleDone, removeHabit } = useHabits()
  const { showLoader, hideLoader } = useLoader()

  const habit = habits.find((h) => h.id === id)
  if (!habit) {
    return (
      <View className="flex-1 justify-center items-center">
        <Text className="text-gray-500">Habit not found</Text>
      </View>
    )
  }

  const doneToday = habit.completedDates.includes(todayStr())

  //conferm delet
  const handleDelete = () => {
    Alert.alert("Delete habit", `Delete "${habit.name}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: async () => {
          try {
            showLoader()
            await removeHabit(habit)
            router.back()
          } catch {
            Alert.alert("Error", "Could not delete the habit")
          } finally {
            hideLoader()
          }
        }
      }
    ])
  }

  return (
    <View className="flex-1 px-5 pt-4">
      <Text className="text-3xl font-bold">{habit.name}</Text>
      <Text className="text-gray-500 mb-4">
        {habit.repeat === "daily" ? "Every day" : "Weekdays"} ·{" "}
        {habit.reminderEnabled
          ? `Reminder ${formatTime(habit.reminderHour, habit.reminderMinute)}`
          : "No reminder"}
      </Text>

      <View className="bg-white rounded-2xl p-4 mb-3">
        <Text className="text-gray-500">Current streak</Text>
        <Text className="text-3xl font-bold text-teal-700">{calcStreak(habit)} days</Text>
      </View>

      <View className="bg-white rounded-2xl p-4 mb-6">
        <Text className="font-bold mb-3">Last 7 days</Text>
        <View className="flex-row">
          {getLast7Days().map((d) => {
            const done = habit.completedDates.includes(d.date)
            return (
              <View key={d.date} className="flex-1 items-center">
                <View className={`w-7 h-7 rounded-full ${done ? "bg-teal-700" : "bg-gray-200"}`} />
                <Text className="text-xs text-gray-500 mt-1">{d.label}</Text>
              </View>
            )
          })}
        </View>
      </View>

      <View className="gap-3">
        <PrimaryButton
          title={doneToday ? "Mark today as not done" : "Mark today as done"}
          onPress={() => toggleDone(habit, todayStr())}
        />
        <PrimaryButton
          title="Edit"
          variant="outline"
          onPress={() => router.push({ pathname: "/habit/form", params: { id: habit.id } })}
        />
        <PrimaryButton title="Delete" variant="danger" onPress={handleDelete} />
      </View>
    </View>
  )
}

export default HabitDetailScreen
