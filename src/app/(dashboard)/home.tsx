import HabitCard from "@/components/HabitCard"
import ProgressCard from "@/components/ProgressCard"
import { useAuth } from "@/hooks/useAuth"
import { useHabits } from "@/hooks/useHabits"
import { Habit } from "@/types/habit"
import { isScheduledOn, todayStr } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useRouter } from "expo-router"
import { useCallback, useMemo } from "react"
import { ActivityIndicator, Alert, FlatList, Text, TouchableOpacity, View } from "react-native"

//shedule today..
const HomeScreen = () => {
  const router = useRouter()
  const { user } = useAuth()
  const { habits, loading, error, refresh, toggleDone } = useHabits()

  //done hbits
  const todayHabits = useMemo(
    () => habits.filter((h) => isScheduledOn(h, new Date())),
    [habits]
  )
  const doneCount = todayHabits.filter((h) => h.completedDates.includes(todayStr())).length

  //stble callback
  const handleToggle = useCallback(
    async (habit: Habit) => {
      try {
        await toggleDone(habit, todayStr())
      } catch {
        Alert.alert("Error", "Could not update the habit")
      }
    },
    [toggleDone]
  )
  const handleOpen = useCallback((habit: Habit) => router.push(`/habit/${habit.id}`), [router])

  const dateText = new Date().toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "short"
  })

  return (
    <View className="flex-1 px-5 pt-4">
      <Text className="text-gray-500">{dateText}</Text>
      <Text className="text-3xl font-bold mb-3">
        Hi{user?.displayName ? `, ${user.displayName}` : ""}
      </Text>

      <ProgressCard done={doneCount} total={todayHabits.length} />

      {error && (
        <TouchableOpacity onPress={refresh} className="bg-red-100 rounded-xl p-3 mb-3">
          <Text className="text-red-700">{error} (tap to retry)</Text>
        </TouchableOpacity>
      )}

      {loading && habits.length === 0 ? (
        <ActivityIndicator size="large" color="#0F766E" className="mt-10" />
      ) : (
        <FlatList
          data={todayHabits}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HabitCard habit={item} onToggle={handleToggle} onPress={handleOpen} />
          )}
          refreshing={loading}
          onRefresh={refresh} 
          ListEmptyComponent={
            <Text className="text-center text-gray-500 mt-10">
              No habits for today. Tap + to add one.
            </Text>
          }
          contentContainerStyle={{ paddingBottom: 100 }}
        />
      )}

      {/* floating add button */}
      <TouchableOpacity
        onPress={() => router.push("/habit/form")}
        className="absolute right-5 bottom-5 w-14 h-14 rounded-full bg-teal-700 items-center justify-center"
      >
        <MaterialIcons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </View>
  )
}

export default HomeScreen
