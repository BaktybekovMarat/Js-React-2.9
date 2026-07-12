import "../App.css";
import Filters from "./TasksFilters";
export default function Footer() {
  return (
    <footer className="footer">
      <span className="todo-count">1 items left</span>
      <Filters></Filters>
      <button className="clear-completed">Clear completed</button>
    </footer>
  );
}
