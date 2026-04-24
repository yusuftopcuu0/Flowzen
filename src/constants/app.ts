import type { TaskPriority, TaskStatus, TeamMember } from "../types/domain";

export const STORAGE_KEYS = {
  users: "flowzen_users_v1",
  session: "flowzen_session_v1",
  tasks: "flowzen_tasks_v1",
  comments: "flowzen_comments_v1",
  activities: "flowzen_activities_v1",
  ui: "flowzen_ui_v1",
} as const;

export const TASK_STATUSES: Array<{ value: TaskStatus; label: string }> = [
  { value: "todo", label: "Todo" },
  { value: "in_progress", label: "In Progress" },
  { value: "done", label: "Done" },
];

export const TASK_PRIORITIES: Array<{ value: TaskPriority; label: string }> = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export const TEAM_SEED: TeamMember[] = [
  {
    id: "u_1",
    name: "Yusuf Demir",
    role: "admin",
    title: "Product Designer",
    avatarColor: "#6c5ce7",
  },
  {
    id: "u_2",
    name: "Ece Kaya",
    role: "member",
    title: "Frontend Engineer",
    avatarColor: "#0984e3",
  },
  {
    id: "u_3",
    name: "Arda Yilmaz",
    role: "member",
    title: "Backend Engineer",
    avatarColor: "#00b894",
  },
];
