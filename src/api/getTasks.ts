import { type TaskData, type Todo } from "../taskTypes";

export async function getTasks() {
  const API_URL = import.meta.env.VITE_API_URL;
  const response = await fetch(`${API_URL}/todos`);

  if (!response.ok) {
    throw new Error("Error happened:" + " " + response.status);
  }
  const getData = await response.json();

  return getData.data.map(
    (task: Todo): TaskData => ({
      id: task._id,
      description: task.text,
      created: new Date(task.createdAt),
      priority: task.priority,
      status: task.completed ? "completed" : "active",
    }),
  );
}
