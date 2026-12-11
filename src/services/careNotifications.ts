import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import type { MaintenanceTask, Tank } from "@/domain/types";
import { buildCareReminderPlan } from "@/domain/careReminders";
import { createAsyncOperationQueue } from "@/domain/asyncOperationQueue";

const ENABLED_KEY = "@tankmate/care-notifications-enabled";
const SOURCE_TAG = "tankmate-care-task";

const notificationQueue = createAsyncOperationQueue();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false
  })
});

export async function areCareNotificationsEnabled(): Promise<boolean> {
  return (await AsyncStorage.getItem(ENABLED_KEY)) === "true";
}

export async function enableCareNotifications(): Promise<boolean> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("care-reminders", {
      name: "Care reminders",
      importance: Notifications.AndroidImportance.DEFAULT,
      vibrationPattern: [0, 180, 100, 180],
      lightColor: "#0B3C49"
    });
  }
  const current = await Notifications.getPermissionsAsync();
  const permission = current.granted ? current : await Notifications.requestPermissionsAsync();
  const allowed = permission.granted ||
    permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
  await AsyncStorage.setItem(ENABLED_KEY, allowed ? "true" : "false");
  return allowed;
}

export async function disableCareNotifications(): Promise<void> {
  await notificationQueue.run(async () => {
    await AsyncStorage.setItem(ENABLED_KEY, "false");
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    await Promise.all(scheduled
      .filter((item) => item.content.data?.source === SOURCE_TAG)
      .map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));
  });
}

export async function syncCareNotifications(
  tasks: readonly MaintenanceTask[],
  tanks: readonly Tank[]
): Promise<number> {
  return notificationQueue.run(async () => {
    if (!(await areCareNotificationsEnabled())) return 0;
    const permission = await Notifications.getPermissionsAsync();
    const allowed = permission.granted ||
      permission.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL;
    if (!allowed) {
      await AsyncStorage.setItem(ENABLED_KEY, "false");
      return 0;
    }

    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    await Promise.all(scheduled
      .filter((item) => item.content.data?.source === SOURCE_TAG)
      .map((item) => Notifications.cancelScheduledNotificationAsync(item.identifier)));

    const plan = buildCareReminderPlan(tasks, tanks);
    await Promise.all(plan.map((reminder) => Notifications.scheduleNotificationAsync({
      content: {
        title: reminder.tankName + " · Care reminder",
        body: reminder.title + " is due today.",
        sound: false,
        data: { source: SOURCE_TAG, taskId: reminder.taskId, tankId: reminder.tankId }
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: reminder.triggerAt,
        channelId: "care-reminders"
      }
    })));
    return plan.length;
  });
}
