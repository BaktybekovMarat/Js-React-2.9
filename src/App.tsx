import "./index.css";
import "./App.css";
import TaskList from "./TaskComponents/TaskList";
import NewTaskForm from "./TaskComponents/NewTaskFrom";
import Footer from "./TaskComponents/Footer";
import { useEffect, useState } from "react";
import type { TaskData, Filter } from "./TaskData";
import { getTasks } from "./api/getTask";

export default function App() {
  const [tasks, setTasks] = useState<TaskData[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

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

  function clearTasks() {
    setTasks(tasks.filter((task) => task.status !== "completed"));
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

  function addNewTask(description: string) {
    const newTask: TaskData = {
      id: Date.now(),
      description,
      created: new Date(),
      status: "active",
    };
    const newTasks = [newTask, ...tasks];
    setTasks(newTasks);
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
              editTaskName={editTaskName}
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
