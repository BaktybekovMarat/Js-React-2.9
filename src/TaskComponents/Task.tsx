import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
interface TaskProps {
  id: string;
  description: string;
  priority: string;
  created: Date;
  status: "completed" | "active";
  deleteTask: (id: string) => void;
  toggleTask: (id: string, checked: boolean) => void;
  saveTaskName: (id: string, newDescription: string) => void;
}
export default function Task({
  id,
  description,
  priority,
  created,
  status,
  deleteTask,
  toggleTask,
  saveTaskName,
}: TaskProps) {
  const createdPost = (createDate: Date) => {
    return formatDistanceToNow(createDate, {
      addSuffix: true,
    });
  };

  const [isEditing, setIsEditing] = useState(false);

  return (
    <li className={isEditing ? "editing" : status}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={status === "completed"}
          onChange={(event) => toggleTask(id, event.currentTarget.checked)}
        />
        <label>
          <span className="description">{description}</span>
          <span className="priority">Priority: {priority}</span>
          <span className="status">Status: {status}</span>
          <span className="created">CreatedAt: {createdPost(created)}</span>
        </label>
        <button
          className="icon icon-edit"
          onClick={() => setIsEditing(true)}
        ></button>
        <button
          className="icon icon-destroy"
          onClick={() => deleteTask(id)}
        ></button>
      </div>
      {isEditing && (
        <input
          autoFocus
          className="edit"
          defaultValue={description}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              saveTaskName(id, e.currentTarget.value);
              setIsEditing(false);
            }
          }}
        />
      )}
    </li>
  );
}
