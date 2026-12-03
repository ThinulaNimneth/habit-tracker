import { Text, View } from "react-native"
import ActionButton from "./ActionButton"

interface Props {
  hour: number
  minute: number
  onChange: (hour: number, minute: number) => void
}

const TimePicker = ({ hour, minute, onChange }: Props) => {
  const pad = (n: number) => String(n).padStart(2, "0")

  return (
    <View className="flex-row items-center justify-center bg-[#F7F7FC] rounded-2xl py-4">

      <View className="items-center mx-5">

        <ActionButton
          icon="keyboard-arrow-up"
          color="#6C63FF"
          size={30}
          onPress={() => onChange((hour + 1) % 24, minute)}
        />

        <Text className="text-[#25253B] text-4xl font-bold my-2">
          {pad(hour)}
        </Text>

        <ActionButton
          icon="keyboard-arrow-down"
          color="#6C63FF"
          size={30}
          onPress={() => onChange((hour + 23) % 24, minute)}
        />

      </View>

      <Text className="text-[#6C63FF] text-4xl font-bold">
        :
      </Text>

      <View className="items-center mx-5">

        <ActionButton
          icon="keyboard-arrow-up"
          color="#6C63FF"
          size={30}
          onPress={() => onChange(hour, (minute + 5) % 60)}
        />

        <Text className="text-[#25253B] text-4xl font-bold my-2">
          {pad(minute)}
        </Text>

        <ActionButton
          icon="keyboard-arrow-down"
          color="#6C63FF"
          size={30}
          onPress={() => onChange(hour, (minute + 55) % 60)}
        />

      </View>

    </View>
  )
}

export default TimePicker