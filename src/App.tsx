import "./index.css";
import "./App.css";
import TaskList from "./TaskComponents/TaskList";
import NewTaskForm from "./TaskComponents/NewTaskFrom";
import Footer from "./TaskComponents/Footer";
import { useEffect, useState } from "react";
import type { TaskData, Filter } from "./taskTypes";
import { getTasks } from "./api/getTasks";

export default function App() {
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const API_URL = import.meta.env.VITE_API_URL;

  const counterActiveTasks = tasks.filter(
    (task) => task.status === "active",
  ).length;

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const data = await getTasks();
        setTasks(data);
      } catch (error) {
        console.error("Error fetching tasks:", error);
        setError("Failed to load tasks. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };
    loadTasks();
  }, []);

  async function refreshTasks() {
    const data = await getTasks();
    setTasks(data);
  }

  async function deleteTask(id: string): Promise<void> {
    setError(null);
    try {
      const deleteTask = await fetch(`${API_URL}/todos/${id}`, {
        method: "DELETE",
      });
      if (!deleteTask.ok) {
        throw new Error(`Delete failed: ${deleteTask.status}`);
      }
      await refreshTasks();
    } catch (error) {
      console.error(`Failed to delete task ${error}`);
      setError("Failed to delete task");
    }
  }

  async function toggleTask(id: string, checked: boolean): Promise<void> {
    setError(null);
    try {
      const checkTask = await fetch(`${API_URL}/todos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: checked }),
      });
      if (!checkTask.ok) {
        throw new Error(`Check failed: ${checkTask.status}`);
      }
      await refreshTasks();
    } catch (error) {
      console.error(`Failed to check task ${error}`);
      setError(`Failed to check taks`);
    }
  }

  function clearTasks() {
    setTasks(tasks.filter((task) => task.status !== "completed"));
  }

  async function saveTaskName(
    id: string,
    newDescription: string,
  ): Promise<void> {
    setError(null);
    try {
      const changeName = await fetch(`${API_URL}/todos/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: newDescription,
        }),
      });
      if (!changeName.ok) {
        throw new Error(`Change name failed ${changeName.status}`);
      }
      await refreshTasks();
    } catch (error) {
      console.error(`Failed to change task name: ${error}`);
      setError(`Failed to update taks name`);
    }
  }

  const [filter, setFilter] = useState<Filter>("all");
  const visibleTasks = tasks.filter((task) => {
    if (filter === "all") {
      return true;
    }
    if (filter === "active") {
      return task.status !== "completed";
    }

    return task.status === "completed";
  });

  async function addNewTask(
    description: string,
    priority: string,
  ): Promise<void> {
    setError(null);
    try {
      const createTask = await fetch(`${API_URL}/todos`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          text: description.trim(),
          priority,
        }),
      });
      if (!createTask.ok) {
        throw new Error(`Create failed: ${createTask.status}`);
      }
      await refreshTasks();
    } catch (error) {
      console.error(`Failed to create task ${error}`);
      setError(`Failed to create taks`);
    }
  }

  return (
    <>
      <section className="todo-app">
        <header className="header">
          <h1>todos</h1>
          <NewTaskForm addNewTask={addNewTask} />
        </header>
        <section className="main">
          {isLoading ? (
            <p className="loading">Loading tasks...</p>
          ) : error ? (
            <p className="empty">{error}</p>
          ) : visibleTasks.length === 0 ? (
            <p className="empty">No tasks found.</p>
          ) : (
            <TaskList
              tasks={visibleTasks}
              deleteTask={deleteTask}
              toggleTask={toggleTask}
              saveTaskName={saveTaskName}
            />
          )}
          <Footer
            filter={filter}
            setFilter={setFilter}
            clearTasks={clearTasks}
            counterActiveTasks={counterActiveTasks}
          />
        </section>
      </section>
    </>
  );
}
