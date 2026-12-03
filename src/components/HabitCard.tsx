import { Habit } from "@/types/habit"
import { calcStreak, formatTime, todayStr } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import React from "react"
import { Text, TouchableOpacity, View } from "react-native"

interface Props {
  habit: Habit
  onToggle: (habit: Habit) => void
  onPress: (habit: Habit) => void
}

const HabitCard = ({ habit, onToggle, onPress }: Props) => {
  const doneToday = habit.completedDates.includes(todayStr())
  const streak = calcStreak(habit)

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => onPress(habit)}
      className={`bg-white rounded-[22px] p-4 mb-3 border ${
        doneToday ? "border-[#D9F5E9]" : "border-[#EEEEF5]"
      }`}
    >
      <View className="flex-row items-center">

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onToggle(habit)}
          className={`w-12 h-12 rounded-2xl items-center justify-center mr-3 ${
            doneToday ? "bg-[#E4F8EF]" : "bg-[#F0EFFF]"
          }`}
        >
          <MaterialIcons
            name={doneToday ? "check-circle" : "radio-button-unchecked"}
            size={26}
            color={doneToday ? "#35C99A" : "#6C63FF"}
          />
        </TouchableOpacity>

        <View className="flex-1">
          <Text
            className={`text-base font-bold ${
              doneToday ? "text-[#A1A1B5] line-through" : "text-[#25253B]"
            }`}
          >
            {habit.name}
          </Text>

          <Text className="text-[#9999AD] text-xs mt-1">
            {habit.reminderEnabled
              ? `Reminder · ${formatTime(
                  habit.reminderHour,
                  habit.reminderMinute
                )}`
              : habit.repeat === "daily"
                ? "Every day"
                : "Weekdays"}
          </Text>
        </View>

        <View className="items-end">
          <View className="flex-row items-center bg-[#FFF5E8] px-2 py-1 rounded-full">
            <MaterialIcons name="local-fire-department" size={14} color="#FF9F43" />
            <Text className="text-[#E99535] text-xs font-bold ml-1">
              {streak}
            </Text>
          </View>

          <MaterialIcons
            name="chevron-right"
            size={21}
            color="#C4C4D4"
            style={{ marginTop: 7 }}
          />
        </View>

      </View>
    </TouchableOpacity>
  )
}

export default React.memo(HabitCard)