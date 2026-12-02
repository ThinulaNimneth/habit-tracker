import { useHabits } from "@/hooks/useHabits"
import { calcStreak, getLast7Days } from "@/utils/date"
import { useMemo } from "react"
import { ScrollView, Text, View } from "react-native"

//stats
const StatsScreen = () => {
  const { habits } = useHabits()

  const stats = useMemo(() => {
    const days = getLast7Days()
    //how mny hbits done
    const perDay = days.map((d) => ({
      label: d.label,
      count: habits.filter((h) => h.completedDates.includes(d.date)).length
    }))
    const maxCount = Math.max(1, ...perDay.map((p) => p.count))
    const bestStreak = Math.max(0, ...habits.map(calcStreak))
    //finishing rte
    const possible = habits.length * 7
    const done = perDay.reduce((sum, p) => sum + p.count, 0)
    const rate = possible === 0 ? 0 : Math.round((done / possible) * 100)
    return { perDay, maxCount, bestStreak, rate }
  }, [habits])

  return (
    <ScrollView className="flex-1 px-5 pt-4">
      <Text className="text-gray-500">This week</Text>
      <Text className="text-3xl font-bold mb-4">Stats</Text>

      <View className="flex-row gap-3 mb-3">
        <View className="flex-1 bg-white rounded-2xl p-4">
          <Text className="text-gray-500">Best streak</Text>
          <Text className="text-3xl font-bold text-teal-700">{stats.bestStreak}</Text>
          <Text className="text-gray-500">days</Text>
        </View>
        <View className="flex-1 bg-white rounded-2xl p-4">
          <Text className="text-gray-500">Completion</Text>
          <Text className="text-3xl font-bold text-teal-700">{stats.rate}%</Text>
          <Text className="text-gray-500">this week</Text>
        </View>
      </View>

      <View className="bg-white rounded-2xl p-4">
        <Text className="font-bold">Habits done per day</Text>
        <View className="flex-row mt-4">
          {stats.perDay.map((p, i) => (
            <View key={i} className="flex-1 items-center">
              <View className="h-28 justify-end">
                <View
                  className="w-6 rounded-md bg-teal-700"
                  style={{ height: Math.max(4, (p.count / stats.maxCount) * 110) }}
                />
              </View>
              <Text className="text-gray-500 text-xs mt-1">{p.label}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  )
}



export default StatsScreen
