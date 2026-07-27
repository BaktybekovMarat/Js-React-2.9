interface AppProps {
  addNewTask: (description: string) => void;
}
export default function NewTaskForm({ addNewTask }: AppProps) {
  return (
    <input
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          addNewTask(event.currentTarget.value);
        }
      }}
    />
  );
}
