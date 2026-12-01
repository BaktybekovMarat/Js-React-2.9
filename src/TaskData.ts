
export interface TaskData{
  id: string;
  description: string;
  created: Date;
  status: "active" | "completed";
}

export interface ApiTask {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}


 export interface Todo {
  _id: string,
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  createdAt: string;
  updatedAt?: string;
}

export type Filter = "all" | "completed" | "active";
