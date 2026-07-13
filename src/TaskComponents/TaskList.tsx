import Task from "./Task.tsx";
export default function TaskList() {
  return (
    <ul className="todo-list">
      <Task
        status="completed"
        description="Completed task"
        created={new Date()}
      />
      <Task status="editing" description="Editing task" created={new Date()} />
      <Task status="view" description="Active task" created={new Date()} />
      <Task status="view" description="Active task" created={new Date()} />
    </ul>
  );
}
