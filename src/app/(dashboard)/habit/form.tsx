import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import TimePicker from "@/components/TimePicker"
import { useHabits } from "@/hooks/useHabits"
import { useLoader } from "@/hooks/useLoader"
import { RepeatType } from "@/types/habit"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useLocalSearchParams, useRouter } from "expo-router"
import { useEffect, useState } from "react"
import {
  Alert,
  ScrollView,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native"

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
    if (!name.trim()) {
      return Alert.alert("Missing name", "Enter a habit name")
    }

    const input = {
      name: name.trim(),
      repeat,
      reminderEnabled,
      reminderHour: hour,
      reminderMinute: minute,
      notificationIds: editing?.notificationIds ?? [],
    }

    try {
      showLoader()

      if (editing) {
        await editHabit(editing, input)
      } else {
        await addHabit(input)
      }

      router.back()

    } catch (err) {
      Alert.alert("Error", "Could not save the habit")
      console.error(err)
    } finally {
      hideLoader()
    }
  }

  return (
    <ScrollView
      className="flex-1 bg-[#F7F7FC]"
      contentContainerStyle={{
        padding: 20,
        paddingBottom: 40,
      }}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}

    >
            {/* Back button */}
      <TouchableOpacity
        onPress={() => router.back()}
        className="w-11 h-11 bg-white rounded-2xl items-center justify-center mb-5"
      >
        <MaterialIcons name="arrow-back" size={24} color="#6C63FF" />
      </TouchableOpacity>


      {/* Header */}
      <View className="mb-7">

        <View className="w-14 h-14 rounded-2xl bg-[#EAE8FF] items-center justify-center mb-4">
          <MaterialIcons
            name="edit-calendar"
            size={29}
            color="#6C63FF"
          />
        </View>

        <Text className="text-[#25253B] text-3xl font-bold">
          {editing ? "Edit Habit" : "Create Habit"}
        </Text>

        <Text className="text-[#9999AD] text-sm mt-2">
          {editing
            ? "Update your routine and stay consistent."
            : "Start with a small habit and build a better life."}
        </Text>

      </View>

      {/* Habit name */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <Text className="text-[#25253B] font-bold text-lg mb-4">
          Habit Details
        </Text>

        <FormInput
          label="Habit name"
          value={name}
          onChangeText={setName}
          autoCapitalize="sentences"
          placeholder="Example: Drink 2L water"
          maxLength={50}
        />

        <Text className="text-[#9999AD] text-xs -mt-2">
          Choose a simple habit you want to build.
        </Text>

      </View>

      {/* Repeat options */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <Text className="text-[#25253B] font-bold text-lg mb-2">
          Repeat Schedule
        </Text>

        <Text className="text-[#9999AD] text-sm mb-4">
          How often do you want to complete this habit?
        </Text>

        <View className="flex-row gap-3">

          {(["daily", "weekdays"] as RepeatType[]).map((r) => {

            const selected = repeat === r

            return (
              <TouchableOpacity
                key={r}
                onPress={() => setRepeat(r)}
                className={`flex-1 rounded-2xl p-4 border-2 items-center ${
                  selected
                    ? "bg-[#F0EFFF] border-[#6C63FF]"
                    : "bg-white border-[#EEEEF5]"
                }`}
              >

                <MaterialIcons
                  name={r === "daily" ? "calendar-today" : "date-range"}
                  size={27}
                  color={selected ? "#6C63FF" : "#A1A1B5"}
                />

                <Text
                  className={`font-bold mt-2 ${
                    selected ? "text-[#6C63FF]" : "text-[#77778B]"
                  }`}
                >
                  {r === "daily" ? "Every day" : "Weekdays"}
                </Text>

              </TouchableOpacity>
            )
          })}

        </View>

      </View>

      {/* Reminder */}
      <View className="bg-white rounded-3xl p-5 mb-5">

        <View className="flex-row justify-between items-center">

          <View className="flex-row items-center flex-1">

            <View className="w-11 h-11 rounded-xl bg-[#FFF1DF] items-center justify-center">
              <MaterialIcons
                name="notifications-active"
                size={23}
                color="#FF9F43"
              />
            </View>

            <View className="ml-3 flex-1">
              <Text className="text-[#25253B] font-bold">
                Daily Reminder
              </Text>

              <Text className="text-[#9999AD] text-xs mt-1">
                Receive a notification
              </Text>
            </View>

          </View>

          <Switch
            value={reminderEnabled}
            onValueChange={setReminderEnabled}
            trackColor={{
              false: "#E1E1EA",
              true: "#B5AFFE",
            }}
            thumbColor={reminderEnabled ? "#6C63FF" : "#FFFFFF"}
          />

        </View>

        {reminderEnabled && (
          <View className="mt-5">

            <View className="h-px bg-[#EEEEF5] mb-5" />

            <Text className="text-[#25253B] font-bold mb-3">
              Reminder Time
            </Text>

            <TimePicker
              hour={hour}
              minute={minute}
              onChange={(h, m) => {
                setHour(h)
                setMinute(m)
              }}
            />

          </View>
        )}

      </View>

      {/* Save */}
      <PrimaryButton
        title={editing ? "Update Habit" : "Create Habit"}
        onPress={handleSave}
      />

      <TouchableOpacity
        onPress={() => router.back()}
        className="items-center py-4"
      >
        <Text className="text-[#9999AD] font-semibold">
          Cancel
        </Text>
      </TouchableOpacity>

    </ScrollView>
  )
}

export default HabitFormScreen