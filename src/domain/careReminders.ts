import type { MaintenanceTask, Tank } from "./types";

export type CareReminderPlanItem = {
  taskId: string;
  tankId: string;
  tankName: string;
  title: string;
  triggerAt: Date;
};

const CARE_REMINDER_HOUR = 9;
const MAX_SCHEDULED_CARE_REMINDERS = 50;

/**
 * Build local-device reminder times for open tasks. Reminders are deliberately
 * approximate morning nudges, not exact-time alarms or husbandry advice.
 */
export function buildCareReminderPlan(
  tasks: readonly MaintenanceTask[],
  tanks: readonly Tank[],
  now = new Date()
): CareReminderPlanItem[] {
  const tankNames = new Map(tanks.filter((tank) => !tank.archivedAt).map((tank) => [tank.id, tank.name]));
  return tasks
    .filter((task) => !task.completedAt && tankNames.has(task.tankId))
    .map((task) => {
      const dueAt = new Date(task.dueAt);
      if (!Number.isFinite(dueAt.getTime())) return null;
      const triggerAt = new Date(dueAt);
      triggerAt.setHours(CARE_REMINDER_HOUR, 0, 0, 0);
      if (triggerAt.getTime() <= now.getTime()) return null;
      return {
        taskId: task.id,
        tankId: task.tankId,
        tankName: tankNames.get(task.tankId)!,
        title: task.title,
        triggerAt
      };
    })
    .filter((item): item is CareReminderPlanItem => item !== null)
    .sort((a, b) => a.triggerAt.getTime() - b.triggerAt.getTime())
    .slice(0, MAX_SCHEDULED_CARE_REMINDERS);
}
