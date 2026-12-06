import Task from "./Task.tsx";
import type { TaskData } from "../taskTypes.ts";


interface TasksListProps {
  tasks?: TaskData[];
  deleteTask: (id: string) => void;
  toggleTask: (id: string, checked: boolean) => void;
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
          priority={task.priority}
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
