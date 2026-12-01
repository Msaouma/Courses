import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

export async function activerRappel(): Promise<boolean> {
  const { granted } = await Notifications.requestPermissionsAsync();
  if (!granted) return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("rappels", {
      name: "Rappels de courses",
      importance: Notifications.AndroidImportance.DEFAULT,
    });
  }

  await Notifications.cancelAllScheduledNotificationsAsync();
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "C'est l'heure des courses !",
      body: "Ta liste t'attend dans Courses.",
    },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
      weekday: 7, // 1 = dimanche, 7 = samedi
      hour: 10,
      minute: 0,
    },
  });
  return true;
}

export async function desactiverRappel() {
  await Notifications.cancelAllScheduledNotificationsAsync();
}

export async function rappelActif(): Promise<boolean> {
  const prevues = await Notifications.getAllScheduledNotificationsAsync();
  return prevues.length > 0;
}
