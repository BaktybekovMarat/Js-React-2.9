import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
interface TaskProps {
  id: number;
  description: string;
  created: Date;
  status: "completed" | "active";
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  saveTaskName: (id: number, newDescription: string) => void;
}
export default function Task({
  id,
  description,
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
          onChange={() => toggleTask(id)}
        />
        <label>
          <span className="description">{description}</span>
          <span className="created">{createdPost(created)}</span>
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
