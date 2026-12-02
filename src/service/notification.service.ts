import { Habit } from "@/types/habit"
import * as Notifications from "expo-notifications"
import { Platform } from "react-native"


//notify
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false
  })
})

//android chnel app strt
export const setupNotificationChannel = async () => {
  if (Platform.OS !== "android") return 
  try {
    await Notifications.setNotificationChannelAsync("habits", {
      name: "Habit reminders",
      importance: Notifications.AndroidImportance.HIGH,
      
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#0F766E",
      sound: "default"
    })
  } catch (err) {
    
    console.log("Notification channel setup skipped:", err)
  }
}



//user permission
export const requestNotificationPermission = async (): Promise<boolean> => {
  const current = await Notifications.getPermissionsAsync()
  if (current.granted) return true
  const asked = await Notifications.requestPermissionsAsync()
  return asked.granted
}



//shedule
export const scheduleHabitReminder = async (
  name: string,
  repeat: Habit["repeat"],
  hour: number,
  minute: number
): Promise<string[]> => {
  const granted = await requestNotificationPermission()
  if (!granted) return []

  const content = {
    title: "Habit reminder",
    body: `Time for: ${name}`
  }
  const ids: string[] = []

  if (repeat === "daily") {
    const id = await Notifications.scheduleNotificationAsync({
      content,
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
        channelId: "habits"
      }
    })
    ids.push(id)
  } else {
    for (const weekday of [2, 3, 4, 5, 6]) {
      const id = await Notifications.scheduleNotificationAsync({
        content,
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
          weekday,
          hour,
          minute,
          channelId: "habits"
        }
      })
      ids.push(id)
    }
  }
  return ids
}




//canc
export const cancelHabitReminder = async (ids: string[]) => {
  for (const id of ids) {
    await Notifications.cancelScheduledNotificationAsync(id)
  }
}