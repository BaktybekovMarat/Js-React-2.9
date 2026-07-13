import NewTaskForm from "../TaskComponents2/NewTaskFrom";
import Footer from "../TaskComponents2/Footer";
import Task from "../TaskComponents2/Task";

export default function TaskList() {
  return (
    <section className="todo-app">
      <header className="header">
        <h1>todos</h1>
        <NewTaskForm />
      </header>
      <section className="main">
        <ul className="todo-list">
          <Task
            status="completed"
            description="Completed task"
            created={new Date()}
          />
          <Task
            status="editing"
            description="Editing task"
            created={new Date()}
          />
          <Task status="view" description="Active task" created={new Date()} />
          <Task
            status="view"
            description="Active task"
            created={new Date()}
          ></Task>
          <Footer />
        </ul>
      </section>
    </section>
  );
}
