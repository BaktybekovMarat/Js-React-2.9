export interface TaskData {
  id: number;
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


export type Filter = "all" | "completed" | "active";
