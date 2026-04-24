import { create } from "zustand";
import type { ActivityLog, Comment, Task, TaskStatus, TeamMember } from "../types/domain";
import { taskService } from "../services/task.service";

interface TaskFilter {
  q: string;
  status: TaskStatus | "all";
  assigneeId: string | "all";
  sortBy: "updatedAt" | "dueDate" | "priority";
}

interface TaskState {
  tasks: Task[];
  comments: Comment[];
  activities: ActivityLog[];
  team: TeamMember[];
  loading: boolean;
  filter: TaskFilter;
  selectedTaskIds: string[];
  hydrate: () => void;
  setFilter: (patch: Partial<TaskFilter>) => void;
  setSelectedTaskIds: (ids: string[]) => void;
  loadComments: (taskId: string) => void;
  createTask: (payload: Omit<Task, "id" | "createdAt" | "updatedAt">, userId: string) => void;
  updateTask: (taskId: string, patch: Partial<Task>, userId: string) => void;
  bulkUpdateStatus: (taskIds: string[], status: TaskStatus, userId: string) => void;
  deleteTask: (taskId: string, userId: string) => void;
  addComment: (taskId: string, userId: string, text: string, parentId?: string) => void;
  resetWorkspace: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  comments: [],
  activities: [],
  team: [],
  loading: true,
  filter: { q: "", status: "all", assigneeId: "all", sortBy: "updatedAt" },
  selectedTaskIds: [],
  hydrate: () => {
    set({
      tasks: taskService.listTasks(),
      activities: taskService.listActivities(),
      team: taskService.teamMembers(),
      loading: false,
    });
  },
  setFilter: (patch) => set({ filter: { ...get().filter, ...patch } }),
  setSelectedTaskIds: (ids) => set({ selectedTaskIds: ids }),
  loadComments: (taskId) => set({ comments: taskService.listComments(taskId) }),
  createTask: (payload, userId) => {
    taskService.createTask(payload, userId);
    get().hydrate();
  },
  updateTask: (taskId, patch, userId) => {
    taskService.updateTask(taskId, patch, userId);
    get().hydrate();
  },
  bulkUpdateStatus: (taskIds, status, userId) => {
    taskIds.forEach((taskId) => taskService.updateTask(taskId, { status }, userId));
    set({ selectedTaskIds: [] });
    get().hydrate();
  },
  deleteTask: (taskId, userId) => {
    taskService.deleteTask(taskId, userId);
    get().hydrate();
  },
  addComment: (taskId, userId, text, parentId) => {
    taskService.addComment(taskId, userId, text, parentId);
    set({ comments: taskService.listComments(taskId) });
    get().hydrate();
  },
  resetWorkspace: () => {
    taskService.resetAll();
    get().hydrate();
  },
}));
