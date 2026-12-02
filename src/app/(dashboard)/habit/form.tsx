import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import TimePicker from "@/components/TimePicker"
import { useHabits } from "@/hooks/useHabits"
import { useLoader } from "@/hooks/useLoader"
import { RepeatType } from "@/types/habit"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import { Alert, ScrollView, Switch, Text, TouchableOpacity, View } from "react-native"

//create and updte
const HabitFormScreen = () => {
  const router = useRouter()
  const { id } = useLocalSearchParams<{ id?: string }>()
  const { habits, addHabit, editHabit } = useHabits()
  const { showLoader, hideLoader } = useLoader()

  const editing = habits.find((h) => h.id === id)

  const [name, setName] = useState("")
  const [repeat, setRepeat] = useState<RepeatType>("daily")
  const [reminderEnabled, setReminderEnabled] = useState(true)
  const [hour, setHour] = useState(9)
  const [minute, setMinute] = useState(0)

  //filling
  useEffect(() => {
    if (editing) {
      setName(editing.name)
      setRepeat(editing.repeat)
      setReminderEnabled(editing.reminderEnabled)
      setHour(editing.reminderHour)
      setMinute(editing.reminderMinute)
    }
  }, [editing?.id])

  const handleSave = async () => {
    if (!name.trim()) return Alert.alert("missing name", "enter a habit name")

    const input = {
      name: name.trim(),
      repeat,
      reminderEnabled,
      reminderHour: hour,
      reminderMinute: minute,
      notificationIds: editing?.notificationIds ?? []
    }
    try {
      showLoader()
      if (editing) await editHabit(editing, input)
      else await addHabit(input)
      router.back()
    } catch (err) {
      Alert.alert("error", "could not save the habit")
      console.error(err)
    } finally {
      hideLoader()
    }
  }

  return (
    <ScrollView className="flex-1 px-5 pt-4" keyboardShouldPersistTaps="handled">
      <Text className="text-2xl font-bold mb-4">{editing ? "Edit habit" : "New habit"}</Text>

      <FormInput
        label="Habit name"
        value={name}
        onChangeText={setName}
        autoCapitalize="sentences"
        placeholder="Drink 2L water"
      />

      <Text className="text-sm text-gray-600 mb-2">Repeat</Text>
      <View className="flex-row gap-2 mb-4">
        {(["daily", "weekdays"] as RepeatType[]).map((r) => (
          <TouchableOpacity
            key={r}
            onPress={() => setRepeat(r)}
            className={`px-4 py-3 rounded-full border ${
              repeat === r ? "bg-teal-700 border-teal-700" : "bg-white border-gray-300"
            }`}
          >
            <Text className={repeat === r ? "text-white" : "text-gray-700"}>
              {r === "daily" ? "Every day" : "Weekdays"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View className="flex-row justify-between items-center bg-white rounded-2xl p-4 mb-3">
        <View>
          <Text className="font-bold">Push notification</Text>
          <Text className="text-gray-500 text-xs">Remind me at this time</Text>
        </View>
        <Switch
          value={reminderEnabled}
          onValueChange={setReminderEnabled}
          trackColor={{ true: "#0F766E" }}
        />
      </View>

      {reminderEnabled && <TimePicker hour={hour} minute={minute} onChange={(h, m) => { setHour(h); setMinute(m) }} />}

      <View className="mt-6 mb-10">
        <PrimaryButton title={editing ? "Update habit" : "Save habit"} onPress={handleSave} />
      </View>
    </ScrollView>
  )
}

export default HabitFormScreen
