import TasksFilters from "./TasksFilters";
import type { Filter } from "../taskTypes";
interface FooterProps {
  filter: Filter;
  setFilter: (newFilter: Filter) => void;
  clearTasks: () => void;
  counterActiveTasks?: number;
}
export default function Footer({
  filter,
  setFilter,
  clearTasks,
  counterActiveTasks = 0,
}: FooterProps) {
  return (
    <footer className="footer">
      <span className="todo-count">{counterActiveTasks} items left</span>
      <TasksFilters filter={filter} setFilter={setFilter} />
      <button className="clear-completed" onClick={() => clearTasks()}>
        Clear completed
      </button>
    </footer>
  );
}
