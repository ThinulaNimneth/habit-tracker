import HabitCard from "@/components/HabitCard"
import PrimaryButton from "@/components/PrimaryButton"
import { useHabits } from "@/hooks/useHabits"
import { Habit } from "@/types/habit"
import { todayStr } from "@/utils/date"
import { useRouter } from "expo-router"
import { useCallback } from "react"
import { FlatList, Text, View } from "react-native"

//all hbits
const HabitsScreen = () => {
  const router = useRouter()
  const { habits, loading, refresh, toggleDone } = useHabits()

  const handleToggle = useCallback((h: Habit) => toggleDone(h, todayStr()), [toggleDone])
  const handleOpen = useCallback((h: Habit) => router.push(`/habit/${h.id}`), [router])

  return (
    <View className="flex-1 px-5 pt-4">
      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard habit={item} onToggle={handleToggle} onPress={handleOpen} />
        )}
        refreshing={loading}
        onRefresh={refresh}
        ListEmptyComponent={<Text className="text-center text-gray-500 mt-10">No habits yet.</Text>}
      />
      <View className="py-3">
        <PrimaryButton title="Add habit" onPress={() => router.push("/habit/form")} />
      </View>
    </View>
  )
}

export default HabitsScreen
