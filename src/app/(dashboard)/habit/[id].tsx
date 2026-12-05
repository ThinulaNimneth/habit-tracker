import PrimaryButton from "@/components/PrimaryButton"
import { useHabits } from "@/hooks/useHabits"
import { useLoader } from "@/hooks/useLoader"
import {
  calcStreak,
  formatTime,
  getLast7Days,
  todayStr,
} from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useLocalSearchParams, useRouter } from "expo-router"
import { Alert, ScrollView, Text, TouchableOpacity, View } from "react-native"

const HabitDetailScreen = () => {
  const router = useRouter()

  const { id } = useLocalSearchParams<{ id: string }>()

  const { habits, toggleDone, removeHabit } = useHabits()

  const { showLoader, hideLoader } = useLoader()

  const habit = habits.find((h) => h.id === id)

  if (!habit) {
    return (
      <View className="flex-1 bg-[#F7F7FC] justify-center items-center">
        <MaterialIcons name="error-outline" size={45} color="#A1A1B5" />
        <Text className="text-[#9999AD] mt-3">
          Habit not found
        </Text>
      </View>
    )
  }

  const doneToday = habit.completedDates.includes(todayStr())

  const handleDelete = () => {
    Alert.alert(
      "Delete habit",
      `Are you sure you want to delete "${habit.name}"?`,
      [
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
          },
        },
      ]
    )
  }

  return (
    <ScrollView
      className="flex-1 bg-[#F7F7FC]"
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 35,
      }}
      showsVerticalScrollIndicator={false}
    >

      {/* Back button */}
      <TouchableOpacity
        onPress={() => router.back()}
        className="w-11 h-11 bg-white rounded-2xl items-center justify-center mb-5"
      >
        <MaterialIcons name="arrow-back" size={24} color="#6C63FF" />
      </TouchableOpacity>



      {/* Habit header */}
      <View className="bg-[#6C63FF] rounded-[28px] p-6 mb-5">

        <View className="w-14 h-14 rounded-2xl bg-white/20 items-center justify-center mb-5">
          <MaterialIcons
            name="flag"
            size={30}
            color="white"
          />
        </View>

        <Text className="text-white/70 text-sm">
          YOUR HABIT
        </Text>

        <Text className="text-white text-3xl font-bold mt-2">
          {habit.name}
        </Text>

        <Text className="text-white/75 text-sm mt-3">
          {habit.repeat === "daily" ? "Every day" : "Weekdays"}
          {"  ·  "}
          {habit.reminderEnabled
            ? formatTime(habit.reminderHour, habit.reminderMinute)
            : "No reminder"}
        </Text>

      </View>

      {/* Streak */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <View className="flex-row items-center">

          <View className="w-12 h-12 bg-[#FFF1DF] rounded-2xl items-center justify-center">
            <MaterialIcons
              name="local-fire-department"
              size={27}
              color="#FF9F43"
            />
          </View>

          <View className="ml-4">
            <Text className="text-[#9999AD] text-sm">
              Current streak
            </Text>

            <Text className="text-[#25253B] text-3xl font-bold">
              {calcStreak(habit)} days
            </Text>
          </View>

        </View>

      </View>

      {/* Weekly history */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <Text className="text-[#25253B] text-lg font-bold">
          Weekly History
        </Text>

        <Text className="text-[#9999AD] text-xs mt-1 mb-5">
          Your progress during the last 7 days
        </Text>

        <View className="flex-row">

          {getLast7Days().map((d) => {

            const done = habit.completedDates.includes(d.date)

            return (
              <View
                key={d.date}
                className="flex-1 items-center"
              >

                <View
                  className={`w-9 h-9 rounded-full items-center justify-center ${
                    done ? "bg-[#35C99A]" : "bg-[#F0EFFF]"
                  }`}
                >

                  <MaterialIcons
                    name={done ? "check" : "remove"}
                    size={19}
                    color={done ? "#FFFFFF" : "#B5AFFE"}
                  />

                </View>

                <Text className="text-[#9999AD] text-xs mt-2">
                  {d.label}
                </Text>

              </View>
            )
          })}

        </View>

      </View>

      {/* Actions */}
      <Text className="text-[#25253B] text-lg font-bold mb-3">
        Manage Habit
      </Text>

      <View className="gap-3">

        <PrimaryButton
          title={
            doneToday
              ? "Mark as Not Completed"
              : "Mark as Completed"
          }
          onPress={() => toggleDone(habit, todayStr())}
        />

        <PrimaryButton
          title="Edit Habit"
          variant="outline"
          onPress={() =>
            router.push({
              pathname: "/habit/form",
              params: { id: habit.id },
            })
          }
        />

        <PrimaryButton
          title="Delete Habit"
          variant="danger"
          onPress={handleDelete}
        />

      </View>

    </ScrollView>
  )
}

export default HabitDetailScreen