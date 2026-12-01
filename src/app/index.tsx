import { useAuth } from "@/hooks/useAuth"
import { Redirect } from "expo-router"
import { ActivityIndicator, View } from "react-native"
import "../global.css"



const IndexScreen = () => {
  const { user, loading } = useAuth()

  if (loading) {
    return (
      <View className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size={"large"} color={"#0F766E"} />
      </View>
    )
  }

  return user ? <Redirect href={"/home"} /> : <Redirect href={"/login"} />
}



export default IndexScreen
