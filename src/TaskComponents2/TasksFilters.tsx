export default function TasksFilters() {
  return (
    <ul className="filters">
      <li>
        <button className="selected">All</button>
      </li>
      <li>
        <button className="active">Active</button>
      </li>
      <li>
        <button>Completed</button>
      </li>
    </ul>
  );
}
