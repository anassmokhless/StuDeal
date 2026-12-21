import * as Notifications from "expo-notifications";
import { Appointment } from "../types";

const ONE_HOUR_MS = 60 * 60 * 1000;

export const scheduleReminders = async (
  appointments: Appointment[],
): Promise<void> => {
  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) return;

  await Notifications.cancelAllScheduledNotificationsAsync();

  for (const appointment of appointments) {
    const reminderTime =
      new Date(appointment.pickup_at).getTime() - ONE_HOUR_MS;
    if (reminderTime <= Date.now()) continue;

    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Ophaalafspraak over 1 uur",
        body: appointment.listing.title,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: new Date(reminderTime),
      },
    });
  }
};
