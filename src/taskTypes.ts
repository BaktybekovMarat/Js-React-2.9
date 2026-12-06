export interface TaskData {
  id: string;
  description: string;
  created: Date;
  priority: string;
  status: "active" | "completed";
}

export interface ApiTask {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
export type Priority = "low" | "medium" | "high";

export interface Todo {
  _id: string;
  text: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
  updatedAt?: string;
}

export type Filter = "all" | "completed" | "active";

export interface NewTaskFormProps {
  addNewTask: (description: string) => void;
}
