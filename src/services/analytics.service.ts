import type { Task } from "../types/domain";
import { isTaskDelayed } from "../utils/helpers";

export const analyticsService = {
  summary(tasks: Task[]) {
    const completed = tasks.filter((task) => task.status === "done").length;
    const inProgress = tasks.filter((task) => task.status === "in_progress").length;
    const delayed = tasks.filter(isTaskDelayed).length;
    const todo = tasks.filter((task) => task.status === "todo").length;
    return { completed, inProgress, delayed, todo, total: tasks.length };
  },
  weeklyProgress(tasks: Task[]) {
    const days = ["Pzt", "Sal", "Car", "Per", "Cum", "Cmt", "Paz"];
    return days.map((day, index) => ({
      day,
      completed: tasks.filter((task) => {
        const d = new Date(task.updatedAt).getDay();
        const normalized = d === 0 ? 6 : d - 1;
        return normalized === index && task.status === "done";
      }).length,
      created: tasks.filter((task) => {
        const d = new Date(task.createdAt).getDay();
        const normalized = d === 0 ? 6 : d - 1;
        return normalized === index;
      }).length,
    }));
  },
  productivityScore(tasks: Task[]) {
    if (!tasks.length) return 0;
    const done = tasks.filter((task) => task.status === "done").length;
    const delayed = tasks.filter(isTaskDelayed).length;
    const onTime = tasks.filter((task) => task.status === "done" && !isTaskDelayed(task)).length;
    return Math.max(10, Math.min(100, Math.round((done * 60 + onTime * 30 - delayed * 15) / tasks.length)));
  },
};
