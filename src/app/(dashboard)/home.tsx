import HabitCard from "@/components/HabitCard"
import ProgressCard from "@/components/ProgressCard"
import { useAuth } from "@/hooks/useAuth"
import { useHabits } from "@/hooks/useHabits"
import { Habit } from "@/types/habit"
import { isScheduledOn, todayStr } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useRouter } from "expo-router"
import { useCallback, useMemo } from "react"
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from "react-native"

const HomeScreen = () => {
  const router = useRouter()

  const { user } = useAuth()

  const { habits, loading, error, refresh, toggleDone } = useHabits()

  // only hbit scedule today
  const todayHabits = useMemo(
    () => habits.filter((h) => isScheduledOn(h, new Date())),
    [habits]
  )

  const doneCount = todayHabits.filter((h) =>
    h.completedDates.includes(todayStr())
  ).length

  // stble call back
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

  const handleOpen = useCallback(
    (habit: Habit) => router.push(`/habit/${habit.id}`),
    [router]
  )

  const dateText = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "numeric",
    month: "long",
  })

  const firstName = user?.displayName?.split(" ")[0]

  return (
    <View className="flex-1 bg-[#F7F7FC]">

      <FlatList
        data={todayHabits}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <HabitCard
            habit={item}
            onToggle={handleToggle}
            onPress={handleOpen}
          />
        )}
        ListHeaderComponent={
          <View>

            {/* Welcome header */}
            <View className="flex-row justify-between items-center mb-6">

              <View>
                <Text className="text-[#9999AD] text-sm font-medium">
                  {dateText}
                </Text>

                <Text className="text-[#25253B] text-3xl font-bold mt-1">
                  Hello, {firstName || "there"}!
                </Text>

                <Text className="text-[#9999AD] text-sm mt-1">
                  Let's make today count.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => router.push("/profile")}
                className="w-12 h-12 bg-[#EAE8FF] rounded-2xl items-center justify-center"
              >
                <MaterialIcons
                  name="person"
                  size={26}
                  color="#6C63FF"
                />
              </TouchableOpacity>

            </View>

            {/* Daily progress */}
            <ProgressCard
              done={doneCount}
              total={todayHabits.length}
            />

            {/* Section heading */}
            <View className="flex-row justify-between items-center mb-4">

              <View>
                <Text className="text-[#25253B] text-xl font-bold">
                  Today's Habits
                </Text>

                <Text className="text-[#9999AD] text-xs mt-1">
                  Small steps, big changes.
                </Text>
              </View>

              <TouchableOpacity
                onPress={() => router.push("/habit")}
              >
                <Text className="text-[#6C63FF] font-bold text-sm">
                  View all
                </Text>
              </TouchableOpacity>

            </View>

            {error && (
              <TouchableOpacity
                onPress={refresh}
                className="bg-red-100 rounded-2xl p-3 mb-4"
              >
                <Text className="text-red-700">
                  {error}. Tap to retry.
                </Text>
              </TouchableOpacity>
            )}

            {loading && habits.length === 0 && (
              <ActivityIndicator
                size="large"
                color="#6C63FF"
                className="mt-8"
              />
            )}

          </View>
        }
        
        ListEmptyComponent={
          !loading ? (
            <View className="bg-white rounded-3xl p-7 items-center mt-2">

              <View className="w-16 h-16 bg-[#F0EFFF] rounded-full items-center justify-center mb-4">
                <MaterialIcons
                  name="check-circle-outline"
                  size={34}
                  color="#6C63FF"
                />
              </View>

              <Text className="text-[#25253B] text-lg font-bold">
                No habits yet!
              </Text>

              <Text className="text-[#9999AD] text-sm text-center mt-2">
                Start building a better routine by adding your first habit.
              </Text>

              <TouchableOpacity
                onPress={() => router.push("/habit/form")}
                className="bg-[#6C63FF] px-6 py-3 rounded-xl mt-5"
              >
                <Text className="text-white font-bold">
                  Create your first habit
                </Text>
              </TouchableOpacity>

            </View>
          ) : undefined
        }
        contentContainerStyle={{
          paddingHorizontal: 20,
          paddingTop: 18,
          paddingBottom: 110,
        }}
        refreshing={loading}
        onRefresh={refresh}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating add button */}
      <TouchableOpacity
        activeOpacity={0.85}
        onPress={() => router.push("/habit/form")}
        className="absolute right-6 bottom-6 w-16 h-16 rounded-2xl bg-[#6C63FF] items-center justify-center"
        style={{
          elevation: 8,
          shadowColor: "#6C63FF",
          shadowOpacity: 0.3,
          shadowRadius: 10,
        }}
      >
        <MaterialIcons name="add" size={32} color="#FFFFFF" />
      </TouchableOpacity>

    </View>
  )
}

export default HomeScreen