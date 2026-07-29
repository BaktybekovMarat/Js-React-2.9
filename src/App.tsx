import "./index.css";
import "./App.css";
import TaskList from "./TaskComponents/TaskList";
import NewTaskForm from "./TaskComponents/NewTaskFrom";
import Footer from "./TaskComponents/Footer";
import { useEffect, useState } from "react";
import type { TaskData, Filter } from "./TaskData";
import { GetTasks } from "./TaskComponents/GetTasks";
import { formatDistanceToNow } from "date-fns";
import { ru } from "date-fns/locale";

export default function App() {
  const [tasks, setTasks] = useState<TaskData[]>([]);

  const counterActiveTasks = tasks.filter(
    (task) => task.status === "active",
  ).length;

  useEffect(() => {
    const loadTasks = async () => {
      const data = await GetTasks();
      setTasks(data);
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

  const createdPost = (date: Date) => {
    return formatDistanceToNow(date, {
      addSuffix: true,
    });
  };

  return (
    <>
      <section className="todo-app">
        <header className="header">
          <h1>todos</h1>
          <NewTaskForm addNewTask={addNewTask} />
        </header>
        <section className="main">
          <TaskList
            tasks={visibleTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTaskName={editTaskName}
            saveTaskName={saveTaskName}
            createdPost={createdPost}
          />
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
