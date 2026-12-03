import HabitCard from "@/components/HabitCard"
import { useHabits } from "@/hooks/useHabits"
import { Habit } from "@/types/habit"
import { todayStr } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useRouter } from "expo-router"
import { useCallback } from "react"
import {
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native"

const HabitsScreen = () => {
  const router = useRouter()

  const { habits, loading, refresh, toggleDone } = useHabits()

  const handleToggle = useCallback(
  (habit: Habit) => toggleDone(habit, todayStr()),
  [toggleDone]
)

  const handleOpen = useCallback(
    (habit: Habit) => router.push(`/habit/${habit.id}`),
    [router]
  )

  return (
    <View className="flex-1 bg-[#F7F7FC]">

      <FlatList
        data={habits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            onToggle={handleToggle}
            onPress={handleOpen}
          />
        )}
        ListHeaderComponent={
          <View className="mb-5">

            <Text className="text-[#9999AD] text-sm">
              YOUR ROUTINE
            </Text>

            <Text className="text-[#25253B] text-3xl font-bold mt-1">
              My Habits
            </Text>

            <Text className="text-[#9999AD] text-sm mt-2">
              Manage your daily activities and build better habits.
            </Text>

            <View className="bg-[#EAE8FF] rounded-2xl p-4 mt-5 flex-row items-center">

              <View className="w-11 h-11 rounded-xl bg-white items-center justify-center">
                <MaterialIcons
                  name="auto-awesome"
                  size={23}
                  color="#6C63FF"
                />
              </View>

              <View className="ml-3 flex-1">
                <Text className="text-[#383080] font-bold">
                  {habits.length} Total Habits
                </Text>

                <Text className="text-[#7770B7] text-xs mt-1">
                  Keep your routine consistent!
                </Text>
              </View>

            </View>

            <Text className="text-[#25253B] font-bold text-lg mt-6 mb-3">
              All Activities
            </Text>

          </View>
        }
        ListEmptyComponent={
          <View className="bg-white rounded-3xl p-7 items-center">

            <MaterialIcons
              name="event-note"
              size={48}
              color="#B4AFFD"
            />

            <Text className="text-[#25253B] font-bold text-lg mt-3">
              No habits added
            </Text>

            <Text className="text-[#9999AD] text-center text-sm mt-2">
              Add your first habit and start your journey.
            </Text>

          </View>
        }
        refreshing={loading}
        onRefresh={refresh}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 20,
          paddingBottom: 25,
        }}
      />

      <TouchableOpacity
        onPress={() => router.push("/habit/form")}
        className="absolute bottom-6 right-6 bg-[#6C63FF] rounded-2xl px-6 py-4 flex-row items-center"
        style={{ elevation: 7 }}
      >
        <MaterialIcons name="add" size={23} color="white" />

        <Text className="text-white font-bold ml-2">
          Add Habit
        </Text>
      </TouchableOpacity>

    </View>
  )
}

export default HabitsScreen