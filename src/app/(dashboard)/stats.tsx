import { useHabits } from "@/hooks/useHabits"
import { calcStreak, getLast7Days } from "@/utils/date"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useMemo } from "react"
import { ScrollView, Text, View } from "react-native"

const StatsScreen = () => {
  const { habits } = useHabits()

  const stats = useMemo(() => {
    const days = getLast7Days()

    const perDay = days.map((d) => ({
      label: d.label,
      count: habits.filter((h) =>
        h.completedDates.includes(d.date)
      ).length,
    }))

    const maxCount = Math.max(1, ...perDay.map((p) => p.count))

    const bestStreak = Math.max(
      0,
      ...habits.map(calcStreak)
    )

    const possible = habits.length * 7

    const done = perDay.reduce(
      (sum, p) => sum + p.count,
      0
    )

    const rate =
      possible === 0
        ? 0
        : Math.round((done / possible) * 100)

    return {
      perDay,
      maxCount,
      bestStreak,
      rate,
      done,
    }
  }, [habits])

  return (
    <ScrollView
      className="flex-1 bg-[#F7F7FC]"
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 30,
      }}
      showsVerticalScrollIndicator={false}
    >

      <Text className="text-[#9999AD] text-sm">
        YOUR PERFORMANCE
      </Text>

      <Text className="text-[#25253B] text-3xl font-bold mt-1 mb-6">
        Insights
      </Text>

      {/* Main achievement card */}
      <View className="bg-[#6C63FF] rounded-[28px] p-5 mb-5">

        <View className="flex-row items-center justify-between">

          <View className="flex-1">
            <Text className="text-white/70 text-sm">
              Weekly completion
            </Text>

            <Text className="text-white text-4xl font-bold mt-2">
              {stats.rate}%
            </Text>

            <Text className="text-white/75 text-xs mt-2">
              {stats.done} habits completed this week
            </Text>
          </View>

          <MaterialIcons
            name="emoji-events"
            size={65}
            color="#FFE28A"
          />

        </View>

        <View className="h-2 bg-white/25 rounded-full mt-5 overflow-hidden">
          <View
            className="h-full bg-[#35C99A] rounded-full"
            style={{ width: `${stats.rate}%` }}
          />
        </View>

      </View>

      {/* Statistics cards */}
      <View className="flex-row gap-3 mb-5">

        <View className="flex-1 bg-white rounded-3xl p-4">

          <View className="w-10 h-10 rounded-xl bg-[#FFF1DF] items-center justify-center">
            <MaterialIcons
              name="local-fire-department"
              size={23}
              color="#FF9F43"
            />
          </View>

          <Text className="text-[#9999AD] text-xs mt-4">
            Best streak
          </Text>

          <Text className="text-[#25253B] text-3xl font-bold mt-1">
            {stats.bestStreak}
          </Text>

          <Text className="text-[#9999AD] text-xs">
            Days
          </Text>

        </View>

        <View className="flex-1 bg-white rounded-3xl p-4">

          <View className="w-10 h-10 rounded-xl bg-[#E5F8F0] items-center justify-center">
            <MaterialIcons
              name="task-alt"
              size={23}
              color="#35C99A"
            />
          </View>

          <Text className="text-[#9999AD] text-xs mt-4">
            Total habits
          </Text>

          <Text className="text-[#25253B] text-3xl font-bold mt-1">
            {habits.length}
          </Text>

          <Text className="text-[#9999AD] text-xs">
            Activities
          </Text>

        </View>

      </View>

      {/* Weekly chart */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <Text className="text-[#25253B] text-lg font-bold">
          Weekly Activity
        </Text>

        <Text className="text-[#9999AD] text-xs mt-1 mb-6">
          Your completed habits over the last 7 days
        </Text>

        <View className="flex-row items-end">

          {stats.perDay.map((p, i) => {

            const height =
              p.count === 0
                ? 5
                : Math.max(10, (p.count / stats.maxCount) * 115)

            return (
              <View
                key={i}
                className="flex-1 items-center"
              >

                <Text className="text-[#9999AD] text-xs mb-2">
                  {p.count}
                </Text>

                <View className="h-[120px] justify-end">

                  <View
                    className={`w-7 rounded-t-xl ${
                      i === 6 ? "bg-[#35C99A]" : "bg-[#8B83FF]"
                    }`}
                    style={{ height }}
                  />

                </View>

                <Text className="text-[#9999AD] text-xs mt-3">
                  {p.label}
                </Text>

              </View>
            )
          })}

        </View>

      </View>

      {/* Motivation card */}
      <View className="bg-[#EAE8FF] rounded-3xl p-5">

        <MaterialIcons
          name="lightbulb"
          size={27}
          color="#6C63FF"
        />

        <Text className="text-[#383080] text-base font-bold mt-2">
          Keep building!
        </Text>

        <Text className="text-[#7770B7] text-sm mt-1 leading-5">
          Consistency is more important than perfection.
          Keep working on your habits every day.
        </Text>

      </View>

    </ScrollView>
  )
}

export default StatsScreen