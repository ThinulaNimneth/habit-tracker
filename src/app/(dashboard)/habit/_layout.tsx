import { Stack } from "expo-router"


const HabitLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerTintColor: "#6C63FF", 
        headerStyle: { backgroundColor: "#F7F7FC" }, 
        headerShadowVisible: false, 
        headerTitle: "", 
        contentStyle: { backgroundColor: "#F7F7FC" },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="form" />
      <Stack.Screen name="[id]" />
    </Stack>
  )
}

export default HabitLayout