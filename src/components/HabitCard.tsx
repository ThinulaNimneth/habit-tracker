import { Habit } from "@/types/habit"
import { calcStreak, formatTime, todayStr } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import React from "react"
import { Text, TouchableOpacity, View } from "react-native"

interface Props {
  habit: Habit
  onToggle: (habit: Habit) => void // ticking
  onPress: (habit: Habit) => void 
}




const HabitCard = ({ habit, onToggle, onPress }: Props) => {
  const doneToday = habit.completedDates.includes(todayStr())
  const streak = calcStreak(habit)

  return (
    <TouchableOpacity
      onPress={() => onPress(habit)}
      className="flex-row items-center bg-white rounded-2xl px-4 py-3 mb-3"
    >
      <TouchableOpacity
        onPress={() => onToggle(habit)}
        className={`w-8 h-8 rounded-full border-2 border-teal-700 items-center justify-center mr-3 ${
          doneToday ? "bg-teal-700" : "bg-white"
        }`}
      >
        {doneToday && <MaterialIcons name="check" size={18} color="#fff" />}
      </TouchableOpacity>

      <View className="flex-1">
        <Text
          className={`text-base font-semibold ${doneToday ? "text-gray-400 line-through" : ""}`}
        >
          {habit.name}
        </Text>
        <Text className="text-gray-500 text-xs">
          {habit.reminderEnabled
            ? `Reminder ${formatTime(habit.reminderHour, habit.reminderMinute)}`
            : "No reminder"}
        </Text>
      </View>

      <Text className="text-teal-700 font-bold text-xs">{streak} day streak</Text>
    </TouchableOpacity>
  )
}



export default React.memo(HabitCard)
