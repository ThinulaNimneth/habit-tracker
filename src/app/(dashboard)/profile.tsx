import PrimaryButton from "@/components/PrimaryButton"
import { useAuth } from "@/hooks/useAuth"
import { useLoader } from "@/hooks/useLoader"
import { logout } from "@/service/auth.service"
import { useRouter } from "expo-router"
import { Alert, Text, View } from "react-native"


const ProfileScreen = () => {
  const router = useRouter()
  const { user } = useAuth()
  const { showLoader, hideLoader } = useLoader()

  const handleLogout = async () => {
    try {
      showLoader()
      await logout()
      router.replace("/login")
    } catch {
      Alert.alert("error", "could not logout")
    } finally {
      hideLoader()
    }
  }

  return (
    <View className="flex-1 px-5 pt-4">
      <Text className="text-3xl font-bold mb-6">Profile</Text>
      <View className="bg-white rounded-2xl p-5 mb-6">
        <Text className="text-gray-500">Name</Text>
        <Text className="text-lg font-semibold mb-3">{user?.displayName ?? "-"}</Text>
        <Text className="text-gray-500">Email</Text>
        <Text className="text-lg font-semibold">{user?.email}</Text>
      </View>
      <PrimaryButton title="Logout" variant="danger" onPress={handleLogout} />
    </View>
  )
}


export default ProfileScreen
