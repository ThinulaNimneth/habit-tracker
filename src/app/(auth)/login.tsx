import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import { useLoader } from "@/hooks/useLoader"
import { login } from "@/service/auth.service"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useRouter } from "expo-router"
import { useState } from "react"
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from "react-native"

const LoginScreen = () => {
  const router = useRouter()

  const { showLoader, hideLoader } = useLoader()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      return Alert.alert("missing data", "Enter your email and password")
    }

    try {
      showLoader()

      await login(email.trim(), password)

      router.replace("/home")

    } catch (err) {
      Alert.alert("Login failed", "invalid email or password")
      console.error(err)
    } finally {
      hideLoader()
    }
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-[#F7F7FC]"
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          justifyContent: "center",
          paddingHorizontal: 25,
          paddingVertical: 35,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* Logo */}
        <View className="items-center mb-10">

          <View className="w-24 h-24 bg-[#6C63FF] rounded-[30px] items-center justify-center mb-5">
            <MaterialIcons
              name="track-changes"
              size={53}
              color="white"
            />
          </View>

          <Text className="text-[#25253B] text-3xl font-bold">
            Habit Tracker
          </Text>

          <Text className="text-[#9999AD] text-sm mt-2">
            Build better habits. Become better.
          </Text>

        </View>

        {/* Form */}
        <View className="bg-white rounded-[28px] p-6">

          <Text className="text-[#25253B] text-2xl font-bold mb-2">
            Welcome Back!
          </Text>

          <Text className="text-[#9999AD] text-sm mb-7">
            Sign in to continue your journey.
          </Text>

          <FormInput
            label="Email address"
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
            placeholder="Enter your password"
          />

          <PrimaryButton
            title="Login to Account"
            onPress={handleLogin}
          />

          <View className="flex-row justify-center mt-6">

            <Text className="text-[#9999AD] text-sm">
              Don't have an account?{" "}
            </Text>

            <TouchableOpacity
              onPress={() => router.push("/register")}
            >
              <Text className="text-[#6C63FF] font-bold text-sm">
                Register
              </Text>
            </TouchableOpacity>

          </View>

        </View>

        <Text className="text-[#B0B0BF] text-xs text-center mt-8">
          Small habits create big changes.
        </Text>

      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default LoginScreen