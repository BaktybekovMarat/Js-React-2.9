import { useState, type SubmitEvent } from "react";
import type { Priority } from "../taskTypes";

interface NewTaskFormProps {
  addNewTask: (description: string, priority: Priority) => Promise<void>;
}

const priorities: Priority[] = ["high", "medium", "low"];

export default function NewTaskForm({ addNewTask }: NewTaskFormProps) {
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("medium");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedDescription = description.trim();
    if (!trimmedDescription) {
      setError("Please input your Task name");
      return;
    }

    setError(null);
    try {
      await addNewTask(trimmedDescription, priority);
      setDescription("");
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Cant to create Task",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <input
        className="new-todo"
        type="text"
        value={description}
        onChange={(event) => {
          setDescription(event.target.value);
          setError(null);
        }}
        placeholder="Task name"
        required
        aria-invalid={error !== null}
        aria-describedby={error ? "task-form-error" : undefined}
      />

      {error && (
        <p id="task-form-error" role="alert">
          {error}
        </p>
      )}

      <fieldset>
        <legend>Priority</legend>
        {priorities.map((value) => (
          <label key={value}>
            <input
              type="radio"
              name="priority"
              value={value}
              checked={priority === value}
              onChange={() => setPriority(value)}
            />
            {value}
          </label>
        ))}
      </fieldset>

      <button className="create-btn" type="submit">
        Create
      </button>
    </form>
  );
}