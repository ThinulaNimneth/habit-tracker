import { Text, TextInput, TextInputProps, View } from "react-native"

interface Props extends TextInputProps {
  label: string
}

const FormInput = ({ label, ...rest }: Props) => (
  <View className="mb-5">

    <Text className="text-[#38384F] text-sm font-bold mb-2">
      {label}
    </Text>

    <TextInput
      className="bg-white border border-[#E7E7F0] rounded-2xl px-4 py-4 text-base text-[#25253B]"
      placeholderTextColor="#A5A5B5"
      autoCapitalize="none"
      {...rest}
    />

  </View>
)

export default FormInput