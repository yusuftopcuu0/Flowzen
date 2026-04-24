import type { Task, TaskStatus } from "../types/domain";

export const uid = () => crypto.randomUUID();

export const nowISO = () => new Date().toISOString();

export const isTaskDelayed = (task: Task) => {
  return task.status !== "done" && new Date(task.dueDate).getTime() < Date.now();
};

export const statusLabelMap: Record<TaskStatus, string> = {
  todo: "Todo",
  in_progress: "In Progress",
  done: "Done",
};
