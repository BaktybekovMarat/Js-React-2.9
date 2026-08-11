interface NewTaskFormProps {
  addNewTask: (description: string) => void;
}
export default function NewTaskForm({ addNewTask }: NewTaskFormProps) {
  return (
    <input
      className="new-todo"
      placeholder="What needs to be done?"
      autoFocus
      onKeyDown={(event) => {
        if (event.key === "Enter") {
          if (event.currentTarget.value.trim() === "") {
            alert("Please enter a task description.");
            return;
          }
          addNewTask(event.currentTarget.value);
          event.currentTarget.value = "";
        }
      }}
    />
  );
}
