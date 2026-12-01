import Task from "./Task.tsx";
import type { TaskData } from "../TaskData";


interface TasksListProps {
  tasks?: TaskData[];
  deleteTask: (id: string) => void;
  toggleTask: (id: string) => void;
  saveTaskName: (id: string, newDescription: string) => void;
}

export default function TaskList({
  tasks = [],
  deleteTask,
  toggleTask,
  saveTaskName,
}: TasksListProps) {
  return (
    <ul className="todo-list">
      { tasks.map((task) => (
        <Task
          key={task.id}
          id={task.id}
          description={task.description}
          created={task.created}
          status={task.status}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          saveTaskName={saveTaskName}
        />
      ))}
    </ul>
  );
}
