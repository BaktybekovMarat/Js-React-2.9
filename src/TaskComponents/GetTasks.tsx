import type { TaskData, ApiTask } from "../TaskData";

export async function GetTasks() {
  const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);

  if (!response.ok) {
    console.error("Error happened" + response.status);
    throw new Error("Cant find the data in this link");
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
