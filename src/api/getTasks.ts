import { type TaskData, type ApiTask } from "../TaskData";

export async function getTasks(): Promise<TaskData[]> {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  

  if (!response.ok) {
    throw new Error("Error happened:" + " " + response.status);
  }
  const getData: ApiTask[] = await response.json();

  return getData.map(
    (task): TaskData => ({
      id: task.id,
      description: task.title,
      created: new Date(),
      status: task.completed ? "completed" : "active",
    }),
  );
}
