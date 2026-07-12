import '../App.css'
import TasksFilter from "./TasksFilter.tsx";
export default function Footer() {
    return (
      <footer className="footer">
        <span className="todo-count">1 items left</span>
        <TasksFilter/>
        <button className="clear-completed">Clear completed</button>
      </footer> 
    )
}
