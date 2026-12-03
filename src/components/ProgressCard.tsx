import React from "react"
import { Text, View } from "react-native"

const ProgressCard = ({
  done,
  total,
}: {
  done: number
  total: number
}) => {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)

  return (
    <View className="bg-[#6C63FF] rounded-[28px] p-5 mb-6">

      <View className="flex-row justify-between items-center mb-5">
        <View>
          <Text className="text-white/75 text-sm font-medium">
            YOUR DAILY PROGRESS
          </Text>

          <Text className="text-white text-3xl font-bold mt-2">
            {pct}% completed
          </Text>

          <Text className="text-white/75 text-sm mt-1">
            {done} of {total} habits completed
          </Text>
        </View>

        <View className="w-[75px] h-[75px] rounded-full border-[5px] border-white/30 items-center justify-center">
          <Text className="text-white text-xl font-bold">
            {pct}%
          </Text>
        </View>
      </View>

      <View className="h-3 rounded-full bg-white/25 overflow-hidden">
        <View
          className="h-full rounded-full bg-[#35C99A]"
          style={{ width: `${pct}%` }}
        />
      </View>

      <Text className="text-white/80 text-xs mt-3">
        {pct === 100
          ? "Amazing! You completed all your habits today!"
          : "Keep going! Every small step counts."}
      </Text>

    </View>
  )
}

export default React.memo(ProgressCard)