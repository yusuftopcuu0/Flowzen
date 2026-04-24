import { STORAGE_KEYS, TEAM_SEED } from "../constants/app";
import type { ActivityLog, Comment, Task, TaskStatus, TeamMember } from "../types/domain";
import { nowISO, uid } from "../utils/helpers";
import { storageService } from "./storage.service";

const readTasks = () => storageService.get<Task[]>(STORAGE_KEYS.tasks, []);
const readComments = () => storageService.get<Comment[]>(STORAGE_KEYS.comments, []);
const readActivities = () => storageService.get<ActivityLog[]>(STORAGE_KEYS.activities, []);

const pushActivity = (userId: string, message: string, taskId?: string) => {
  const next = [{ id: uid(), userId, message, taskId, createdAt: nowISO() }, ...readActivities()];
  storageService.set(STORAGE_KEYS.activities, next.slice(0, 200));
};

export const taskService = {
  teamMembers(): TeamMember[] {
    return TEAM_SEED;
  },
  listTasks() {
    return readTasks();
  },
  listComments(taskId: string) {
    return readComments().filter((comment) => comment.taskId === taskId);
  },
  listActivities() {
    return readActivities();
  },
  createTask(
    payload: Omit<Task, "id" | "createdAt" | "updatedAt" | "status"> & { status?: TaskStatus },
    userId: string,
  ) {
    const task: Task = {
      id: uid(),
      createdAt: nowISO(),
      updatedAt: nowISO(),
      status: payload.status ?? "todo",
      ...payload,
    };
    const tasks = [task, ...readTasks()];
    storageService.set(STORAGE_KEYS.tasks, tasks);
    pushActivity(userId, `Yeni task olusturdu: ${task.title}`, task.id);
    return task;
  },
  updateTask(taskId: string, patch: Partial<Task>, userId: string) {
    const tasks = readTasks().map((task) =>
      task.id === taskId ? { ...task, ...patch, updatedAt: nowISO() } : task,
    );
    storageService.set(STORAGE_KEYS.tasks, tasks);
    pushActivity(userId, "Task guncelledi", taskId);
  },
  deleteTask(taskId: string, userId: string) {
    storageService.set(
      STORAGE_KEYS.tasks,
      readTasks().filter((task) => task.id !== taskId),
    );
    storageService.set(
      STORAGE_KEYS.comments,
      readComments().filter((comment) => comment.taskId !== taskId),
    );
    pushActivity(userId, "Task sildi", taskId);
  },
  addComment(taskId: string, userId: string, text: string, parentId?: string) {
    const comment: Comment = { id: uid(), taskId, userId, text, createdAt: nowISO(), parentId };
    storageService.set(STORAGE_KEYS.comments, [comment, ...readComments()]);
    pushActivity(userId, parentId ? "Yoruma yanit verdi" : "Taska yorum ekledi", taskId);
  },
  resetAll() {
    storageService.set(STORAGE_KEYS.tasks, []);
    storageService.set(STORAGE_KEYS.comments, []);
    storageService.set(STORAGE_KEYS.activities, []);
  },
};
