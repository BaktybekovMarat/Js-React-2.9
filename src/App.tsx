import "./index.css";
import "./App.css";
import TaskList from "./TaskComponents/TaskList";
import NewTaskForm from "./TaskComponents/NewTaskFrom";
import Footer from "./TaskComponents/Footer";
import { useState } from "react";
import type TaskData from "./TaskData";

export default function App() {
  const [tasks, setTasks] = useState<TaskData[]>([
    {
      id: 1,
      description: "Completed Task",
      created: new Date(),
      status: "completed",
    },
    {
      id: 2,
      description: "Editing Task",
      created: new Date(),
      status: "editing",
    },
    {
      id: 3,
      description: "Active Task",
      created: new Date(),
      status: "active",
    },
  ]);

  function deleteTask(id: number) {
    setTasks(tasks.filter((task) => task.id !== id));
  }
  function toggleTask(id: number) {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        return {
          ...task,
          status: task.status === "completed" ? "active" : "completed",
        };
      }),
    );
  }

  function editTaskName(id: number) {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }
        return {
          ...task,
          status: "editing",
        };
      }),
    );
  }

  function saveTaskName(id: number, newDescription: string) {
    setTasks(
      tasks.map((task) => {
        if (task.id !== id) {
          return task;
        }

        return {
          ...task,
          description: newDescription,
          status: "active",
        };
      }),
    );
  }

  return (
    <>
      <section className="todo-app">
        <header className="header">
          <h1>todos</h1>
          <NewTaskForm />
        </header>
        <section className="main">
          <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTaskName={editTaskName}
            saveTaskName={saveTaskName}
          />
          <Footer />
        </section>
      </section>
    </>
  );
}
