import { Text, TouchableOpacity } from "react-native"

interface Props {
  title: string
  onPress: () => void
  disabled?: boolean
  variant?: "primary" | "danger" | "outline"
}



const PrimaryButton = ({ title, onPress, disabled, variant = "primary" }: Props) => {
  const bg =
    variant === "primary"
      ? "bg-teal-700"
      : variant === "danger"
        ? "bg-red-600"
        : "bg-white border border-teal-700"
  const text = variant === "outline" ? "text-teal-700" : "text-white"
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      className={`${bg} rounded-2xl py-4 items-center ${disabled ? "opacity-50" : ""}`}
    >
      <Text className={`${text} text-base font-bold`}>{title}</Text>
    </TouchableOpacity>
  )
}



export default PrimaryButton
