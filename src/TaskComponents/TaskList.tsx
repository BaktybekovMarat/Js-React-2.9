import Task from "./Task.tsx";
import type { TaskData } from "../TaskData";

interface TasksListProps {
  tasks: TaskData[];
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  editTaskName: (id: number) => void;
  saveTaskName: (id: number, newDescription: string) => void;
  createdPost: (date: Date) => string;
}
export default function TaskList({
  tasks,
  deleteTask,
  toggleTask,
  editTaskName,
  saveTaskName,
  createdPost,
}: TasksListProps) {
  return (
    <ul className="todo-list">
      {tasks.map((task) => (
        <Task
          key={task.id}
          id={task.id}
          description={task.description}
          created={task.created}
          status={task.status}
          deleteTask={deleteTask}
          toggleTask={toggleTask}
          editTaskName={editTaskName}
          saveTaskName={saveTaskName}
          createdPost={createdPost}
        />
      ))}
    </ul>
  );
}
