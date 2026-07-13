import "./index.css";
import "./App.css";
import TaskList from "./TaskComponents/TaskList";
import NewTaskForm from "./TaskComponents/NewTaskFrom";
import Footer from "./TaskComponents/Footer";

export default function App() {
  return (
    <>
      <section className="todo-app">
        <header className="header">
          <h1>todos</h1>
          <NewTaskForm />
        </header>
        <section className="main">
          <TaskList />
          <Footer />
        </section>
      </section>
    </>
  );
}
