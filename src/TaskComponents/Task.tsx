interface Props {
  id: number;
  description: string;
  created: Date;
  status: "completed" | "active" | "editing";
  deleteTask: (id: number) => void;
  toggleTask: (id: number) => void;
  editTaskName: (id: number) => void;
  saveTaskName: (id: number, newDescription: string) => void;
  createdPost: (date: Date) => string;
}

export default function Task({
  id,
  description,
  created,
  status,
  deleteTask,
  toggleTask,
  editTaskName,
  saveTaskName,
  createdPost,
}: Props) {
  return (
    <li className={status}>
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
          onClick={() => editTaskName(id)}
        ></button>
        <button
          className="icon icon-destroy"
          onClick={() => deleteTask(id)}
        ></button>
      </div>
      {status === "editing" && (
        <input
          className="edit"
          defaultValue={description}
          onKeyDown={(event) => {
            if (event.key === "Enter")
              saveTaskName(id, event.currentTarget.value);
          }}
        />
      )}
    </li>
  );
}
