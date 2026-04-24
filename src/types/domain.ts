export type ThemeMode = "light" | "dark";
export type TaskPriority = "low" | "medium" | "high";
export type TaskStatus = "todo" | "in_progress" | "done";

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
}

export interface Session {
  userId: string;
  token: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: "admin" | "member";
  avatarColor: string;
  title?: string;
}

export interface Comment {
  id: string;
  taskId: string;
  userId: string;
  text: string;
  createdAt: string;
  parentId?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
  dueDate: string;
  assigneeId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  estimate?: number;
  labels?: string[];
  attachments?: Array<{ id: string; name: string; sizeKb: number }>;
}

export interface ActivityLog {
  id: string;
  userId: string;
  message: string;
  taskId?: string;
  createdAt: string;
}
