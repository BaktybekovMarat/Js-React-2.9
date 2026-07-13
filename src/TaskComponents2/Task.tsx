interface Props {
  description: string;
  created: Date;
  status: "completed" | "active" | "editing" | "view";
}

export default function Task({ description, status }: Props) {
  return (
    <div>
      <li className={status}>
        <div className="view">
          <input className="toggle" type="checkbox" />
          <label>
            <span className="description">{description}</span>
            <span className="created">
            </span>
          </label>
          <button className="icon icon-edit"></button>
          <button className="icon icon-destroy"></button>
        </div>
        {status === "editing" && (
          <input className="edit" value="Editing task" />
        )}
      </li>
    </div>
  );
}
