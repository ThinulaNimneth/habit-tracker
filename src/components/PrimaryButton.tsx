import { Text, TouchableOpacity } from "react-native"

interface Props {
  title: string
  onPress: () => void
  disabled?: boolean
  variant?: "primary" | "danger" | "outline"
}

const PrimaryButton = ({
  title,
  onPress,
  disabled,
  variant = "primary",
}: Props) => {
  const background =
    variant === "primary"
      ? "bg-[#6C63FF]"
      : variant === "danger"
        ? "bg-[#FF5D70]"
        : "bg-white border-2 border-[#6C63FF]"

  const textColor =
    variant === "outline" ? "text-[#6C63FF]" : "text-white"

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled}
      className={`${background} rounded-2xl py-4 items-center justify-center ${
        disabled ? "opacity-50" : ""
      }`}
    >
      <Text className={`${textColor} text-base font-bold`}>
        {title}
      </Text>
    </TouchableOpacity>
  )
}

export default PrimaryButton