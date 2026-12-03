import FormInput from "@/components/FormInput"
import PrimaryButton from "@/components/PrimaryButton"
import { useLoader } from "@/hooks/useLoader"
import { register } from "@/service/auth.service"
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

const RegisterScreen = () => {
  const router = useRouter()

  const { showLoader, hideLoader } = useLoader()

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [conPassword, setConPassword] = useState("")

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !password || !conPassword) {
      return Alert.alert("Missing data", "Fill all the fields")
    }

    if (password.length < 6) {
      return Alert.alert("weak password", "use at least 6 characters")
    }

    if (password !== conPassword) {
      return Alert.alert("mismatch", "Passwords not match")
    }

    try {
      showLoader()

      await register(name.trim(), email.trim(), password)

      router.replace("/home")

    } catch (err: any) {
      Alert.alert(
        "Register failed",
        err?.message ?? "Something went wrong"
      )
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
          paddingVertical: 30,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >

        {/* Header */}
        <View className="items-center mb-7">

          <View className="w-20 h-20 bg-[#6C63FF] rounded-[25px] items-center justify-center mb-4">

            <MaterialIcons
              name="person-add"
              size={40}
              color="white"
            />

          </View>

          <Text className="text-[#25253B] text-3xl font-bold">
            Create Account
          </Text>

          <Text className="text-[#9999AD] text-sm mt-2">
            Start building your better routine.
          </Text>

        </View>

        {/* Register form */}
        <View className="bg-white rounded-[28px] p-6">

          <Text className="text-[#25253B] text-xl font-bold mb-5">
            Your Information
          </Text>

          <FormInput
            label="Full name"
            value={name}
            onChangeText={setName}
            autoCapitalize="words"
            placeholder="Your name"
          />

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
            placeholder="At least 6 characters"
          />

          <FormInput
            label="Confirm password"
            value={conPassword}
            onChangeText={setConPassword}
            secureTextEntry
            placeholder="Enter password again"
          />

          <PrimaryButton
            title="Create My Account"
            onPress={handleRegister}
          />

          <View className="flex-row justify-center mt-6">

            <Text className="text-[#9999AD] text-sm">
              Already have an account?{" "}
            </Text>

            <TouchableOpacity
              onPress={() => router.back()}
            >
              <Text className="text-[#6C63FF] font-bold text-sm">
                Login
              </Text>
            </TouchableOpacity>

          </View>

        </View>

      </ScrollView>
    </KeyboardAvoidingView>
  )
}

export default RegisterScreen