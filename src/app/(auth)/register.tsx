import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import { useLoader } from "@/hooks/useLoader"
import { register } from "@/service/auth.service"
import { useRouter } from "expo-router"
import { useState } from "react"
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native"


const RegisterScreen = () => {
  const router = useRouter()
  const { showLoader, hideLoader } = useLoader()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [conPassword, setConPassword] = useState("")

  const handleRegister = async () => {
    //validationing
    if (!name.trim() || !email.trim() || !password) {
      return Alert.alert("Missing data", "Fill all the fields")
    }
    if (password.length < 6) {
      return Alert.alert("Weak password", "Use at least 6 characters")
    }
    if (password !== conPassword) {
      return Alert.alert("Mismatch", "Passwords do not match")
    }
    try {
      showLoader()
      await register(name.trim(), email.trim(), password)
      router.replace("/home")
    } catch (err: any) {
      Alert.alert("Register failed", err?.message ?? "Something went wrong")
    } finally {
      hideLoader()
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-stone-100"
    >
      <ScrollView contentContainerClassName="flex-grow justify-center px-6">
        <Text className="text-3xl font-bold text-teal-700 mb-6">Create account</Text>

        <FormInput label="Name" value={name} onChangeText={setName} autoCapitalize="words" />
        <FormInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
        />
        <FormInput label="Password" value={password} onChangeText={setPassword} secureTextEntry />
        <FormInput
          label="Confirm password"
          value={conPassword}
          onChangeText={setConPassword}
          secureTextEntry
        />

        <PrimaryButton title="Register" onPress={handleRegister} />

        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">Already registered? </Text>
          <Text className="text-teal-700 font-bold" onPress={() => router.back()}>
            Login
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default RegisterScreen
