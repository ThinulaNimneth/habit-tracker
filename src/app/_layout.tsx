import { AuthProvider } from "@/context/AuthContext"
import { HabitProvider } from "@/context/HabitContext"
import { LoaderProvider } from "@/context/LoaderContext"
import { setupNotificationChannel } from "@/service/notification.service"
import { Slot } from "expo-router"
import { useEffect } from "react"
import { SafeAreaView } from "react-native-safe-area-context"



const RootLayout = () => {
  useEffect(() => {
    setupNotificationChannel() //android notify 
  }, [])

  return (
    <LoaderProvider>
      <AuthProvider>
        <HabitProvider>
          <SafeAreaView className="flex-1 bg-stone-100">
            <Slot />
          </SafeAreaView>
        </HabitProvider>
      </AuthProvider>
    </LoaderProvider>
  )
}

export default RootLayout
