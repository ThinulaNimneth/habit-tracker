import { Stack } from "expo-router"



const HabitLayout = () => {
  return (
    <Stack screenOptions={{ headerTintColor: "#0F766E" }}>
      <Stack.Screen name="index" options={{ title: "My Habits" }} />
      <Stack.Screen name="form" options={{ title: "Habit" }} />
      <Stack.Screen name="[id]" options={{ title: "Details" }} />
    </Stack>
  )
}

export default HabitLayout
