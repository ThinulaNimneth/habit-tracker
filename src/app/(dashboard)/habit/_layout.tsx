import { Stack } from "expo-router"


const HabitLayout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: "#F7F7FC" },
      }}
    />
  )
}

export default HabitLayout