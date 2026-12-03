import PrimaryButton from "@/components/PrimaryButton"
import { useAuth } from "@/hooks/useAuth"
import { useLoader } from "@/hooks/useLoader"
import { logout } from "@/service/auth.service"
import MaterialIcons from "@react-native-vector-icons/material-icons"
import { useRouter } from "expo-router"
import { Alert, Text, View } from "react-native"

const ProfileScreen = () => {
  const router = useRouter()

  const { user } = useAuth()

  const { showLoader, hideLoader } = useLoader()

  const handleLogout = async () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: async () => {
            try {
              showLoader()
              await logout()
              router.replace("/login")
            } catch {
              Alert.alert("Error", "Could not logout")
            } finally {
              hideLoader()
            }
          },
        },
      ]
    )
  }

  return (
    <View className="flex-1 bg-[#F7F7FC] px-5 pt-6">

      <Text className="text-[#9999AD] text-sm">
        ACCOUNT SETTINGS
      </Text>

      <Text className="text-[#25253B] text-3xl font-bold mt-1 mb-7">
        My Profile
      </Text>

      {/* Profile card */}
      <View className="bg-[#6C63FF] rounded-[28px] p-6 items-center mb-6">

        <View className="w-20 h-20 rounded-full bg-white/20 items-center justify-center border-2 border-white/40">

          <MaterialIcons
            name="person"
            size={45}
            color="white"
          />

        </View>

        <Text className="text-white text-xl font-bold mt-4">
          {user?.displayName || "Habit Tracker User"}
        </Text>

        <Text className="text-white/70 text-sm mt-1">
          {user?.email}
        </Text>

        <View className="bg-white/20 px-4 py-2 rounded-full mt-4">
          <Text className="text-white text-xs font-bold">
            HABIT TRACKER MEMBER
          </Text>
        </View>

      </View>

      {/* Account details */}
      <Text className="text-[#25253B] font-bold text-lg mb-3">
        Account Information
      </Text>

      <View className="bg-white rounded-3xl p-4 mb-6">

        <View className="flex-row items-center py-3">

          <View className="w-11 h-11 bg-[#F0EFFF] rounded-xl items-center justify-center">
            <MaterialIcons name="person-outline" size={23} color="#6C63FF" />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-[#9999AD] text-xs">Full name</Text>
            <Text className="text-[#25253B] font-semibold mt-1">
              {user?.displayName || "Not available"}
            </Text>
          </View>

        </View>

        <View className="h-px bg-[#EEEEF5]" />

        <View className="flex-row items-center py-3">

          <View className="w-11 h-11 bg-[#E5F8F0] rounded-xl items-center justify-center">
            <MaterialIcons name="email" size={22} color="#35C99A" />
          </View>

          <View className="ml-3 flex-1">
            <Text className="text-[#9999AD] text-xs">Email address</Text>
            <Text className="text-[#25253B] font-semibold mt-1">
              {user?.email || "Not available"}
            </Text>
          </View>

        </View>

      </View>

      {/* Logout */}
      <PrimaryButton
        title="Logout"
        variant="danger"
        onPress={handleLogout}
      />

      <Text className="text-[#B0B0BF] text-xs text-center mt-6">
        Habit Tracker · Build better habits every day
      </Text>

    </View>
  )
}

export default ProfileScreen