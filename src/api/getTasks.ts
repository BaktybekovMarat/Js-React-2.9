import { type TaskData, type ApiTask, type Todo } from "../TaskData";

export async function getTasks() {
  // const response = await fetch(`https://jsonplaceholder.typicode.com/todos`);
  const response = await fetch("http://localhost:3001/api/todos");

  if (!response.ok) {
    throw new Error("Error happened:" + " " + response.status);
  }
  const getData = await response.json();

  const tasks = getData.data.map(
    (task: Todo): TaskData => ({
      id: task._id,
      description: task.text,
      created: new Date(task.createdAt),
      status: task.completed ? "completed" : "active",
    }),
  );
  return tasks;
}

export async function getTodos() {
  const response = await fetch("http://localhost:3001/api/todos");

  if (!response.ok) {
    throw new Error("Failed to fetch todos");
  }

  const result = await response.json();

  const tasks = result.data;

  return tasks;
}
