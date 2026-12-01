import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import { useLoader } from "@/hooks/useLoader"
import { login } from "@/service/auth.service"
import { useRouter } from "expo-router"
import { useState } from "react"
import { Alert, KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native"


const LoginScreen = () => {
  const router = useRouter()
  const { showLoader, hideLoader } = useLoader()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      return Alert.alert("Missing data", "Enter your email and password")
    }
    try {
      showLoader()
      await login(email.trim(), password)
      router.replace("/home")
    } catch (err: any) {
      Alert.alert("Login failed", "Invalid email or password")
      console.error(err)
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
        <Text className="text-4xl font-bold text-teal-700 mb-1">Habit Tracker</Text>
        <Text className="text-gray-500 mb-8">Build habits that stick.</Text>

        <FormInput
          label="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholder="you@example.com"
        />
        <FormInput
          label="Password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          placeholder="••••••"
        />

        <PrimaryButton title="Login" onPress={handleLogin} />

        <View className="flex-row justify-center mt-6">
          <Text className="text-gray-500">No account? </Text>
          <Text className="text-teal-700 font-bold" onPress={() => router.push("/register")}>
            Register
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  )
}



export default LoginScreen
