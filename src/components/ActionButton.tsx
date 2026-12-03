import MaterialIcons from "@react-native-vector-icons/material-icons"
import { ComponentProps } from "react"
import { TouchableOpacity } from "react-native"

type IconType = ComponentProps<typeof MaterialIcons>["name"]

interface Props {
  onPress: () => void
  icon: IconType
  color?: string
  size?: number
}

const ActionButton = ({
  onPress,
  icon,
  size = 28,
  color = "#6C63FF",
}: Props) => (
  <TouchableOpacity onPress={onPress} hitSlop={10}>
    <MaterialIcons
      name={icon}
      color={color}
      size={size}
    />
  </TouchableOpacity>
)

export default ActionButton