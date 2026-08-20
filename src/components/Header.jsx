export function Header(props) {
  const { todos } = props;
  const todosLenght = todos.length;
  const isTasksPlural = todos.length != 1;
  const taskOrTasks = isTasksPlural ? "tasks" : "task";
  return (
    <header>
      <h1 className="text-gradient">
        You have {todosLenght} open {taskOrTasks}.
      </h1>
    </header>
  );
}
