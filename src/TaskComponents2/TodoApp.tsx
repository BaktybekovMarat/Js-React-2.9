import InputNewTask from "./InputNewTask.tsx";
import { TodoItem } from "./TodoItem.tsx";
import Footer from "./Footer.tsx";
import "../App.css";

export default function TodoApp() {
  return (
    <section className="todo-app">
      <header className="header">
        <h1>todos</h1>
        <InputNewTask />
      </header>
      <section className="main">
        <ul className="todo-list">
          <TodoItem
            status="completed"
            description="Completed task"
            created=""
          />
          <TodoItem status="editing" description="Editing task" created="" />
          <TodoItem status="view" description="Active task" created="" />
          <Footer />
        </ul>
      </section>
    </section>
  );
}
