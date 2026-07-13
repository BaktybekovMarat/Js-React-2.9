import TasksFilters from "../TaskComponents2/TasksFilters";
export default function Footer() {
    return (
      <footer className="footer">
        <span className="todo-count">1 items left</span>
        <TasksFilters/>
        <button className="clear-completed">Clear completed</button>
      </footer> 
    )
}
