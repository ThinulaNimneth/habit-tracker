import { Text, TextInput, TextInputProps, View } from "react-native"

interface Props extends TextInputProps {
  label: string
}



const FormInput = ({ label, ...rest }: Props) => (
  <View className="mb-4">
    <Text className="text-sm text-gray-600 mb-1">{label}</Text>
    <TextInput
      className="bg-white border border-gray-300 rounded-xl px-4 py-3 text-base"
      placeholderTextColor="#9CA3AF"
      autoCapitalize="none"
      {...rest}
    />
  </View>
)



export default FormInput
