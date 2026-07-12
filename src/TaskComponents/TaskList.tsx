import "../App.css";
import NewTaskFrom from "./NewTaskForm";
import Task from "./Task";
import Footer from "./Footer";

export default function TaskList() {
  return (
    <section className="todo-app">
      <header className="header">
        <h1>todos</h1>
        <NewTaskFrom></NewTaskFrom>
      </header>
      <section className="main">
        <ul className="todo-list">
          <Task created={new Date()}>
            <li className="completed">
              <div className="view">
                <input className="toggle" type="checkbox" />
                <label>
                  <span className="description">Completed task</span>
                  <span className="created">created 17 seconds ago</span>
                </label>
                <button className="icon icon-edit"></button>
                <button className="icon icon-destroy"></button>
              </div>
            </li>
          </Task>
          <Task created={new Date()}>
            <li className="editing">
              <div className="view">
                <input className="toggle" type="checkbox" />
                <label>
                  <span className="description">Editing task</span>
                  <span className="created">created 5 minutes ago</span>
                </label>
                <button className="icon icon-edit"></button>
                <button className="icon icon-destroy"></button>
              </div>
              <input type="text" className="edit" value="Editing task" />
            </li>
          </Task>
          <Task created={new Date()}>
            <li>
              <div className="view">
                <input className="toggle" type="checkbox" />
                <label>
                  <span className="description">Active task</span>
                  <span className="created">created 5 minutes ago</span>
                </label>
                <button className="icon icon-edit"></button>
                <button className="icon icon-destroy"></button>
              </div>
            </li>
          </Task>
          <Task created={new Date()}>
            <li>
              <div className="view">
                <input className="toggle" type="checkbox" />
                <label>
                  <span className="description">Active task</span>
                  <span className="created">Created 14 min ago</span>
                </label>
                <button className="icon icon-edit"></button>
                <button className="icon icon-destroy"></button>
              </div>
            </li>
          </Task>
        </ul>
        <Footer></Footer>
      </section>
    </section>
  );
}
