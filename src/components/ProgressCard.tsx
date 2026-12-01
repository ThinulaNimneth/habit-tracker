import React from "react";
import { Text, View } from "react-native";



const ProgressCard = ({ done, total }: { done: number; total: number }) => {
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return (
    <View className="bg-white rounded-2xl p-4 mb-3">
      <View className="flex-row justify-between">
        <Text className="font-bold text-base">
          {done} of {total} done
        </Text>
        <Text className="text-gray-500">{pct}%</Text>
      </View>
      <View className="h-2.5 rounded-full bg-teal-100 mt-3">
        <View className="h-2.5 rounded-full bg-teal-700" style={{ width: `${pct}%` }} />
      </View>
    </View>
  )
}



export default React.memo(ProgressCard)
