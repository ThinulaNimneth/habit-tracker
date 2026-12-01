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
    <View className="flex-row items-center justify-center bg-white rounded-xl py-3">
      <View className="items-center mx-4">
        <ActionButton icon="keyboard-arrow-up" onPress={() => onChange((hour + 1) % 24, minute)} />
        <Text className="text-3xl font-bold my-1">{pad(hour)}</Text>
        <ActionButton icon="keyboard-arrow-down" onPress={() => onChange((hour + 23) % 24, minute)} />
      </View>
      <Text className="text-3xl font-bold">:</Text>
      <View className="items-center mx-4">
        <ActionButton icon="keyboard-arrow-up" onPress={() => onChange(hour, (minute + 5) % 60)} />
        <Text className="text-3xl font-bold my-1">{pad(minute)}</Text>
        <ActionButton icon="keyboard-arrow-down" onPress={() => onChange(hour, (minute + 55) % 60)} />
      </View>
    </View>
  )
}



export default TimePicker
