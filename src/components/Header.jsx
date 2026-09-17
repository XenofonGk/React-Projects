export function Header(props) {
  const { todos } = props;
  const openCount = todos.filter((todo) => !todo.complete).length;
  const taskOrTasks = openCount === 1 ? "task" : "tasks";
  return (
    <header>
      <h1 className="text-gradient">
        You have {openCount} open {taskOrTasks}.
      </h1>
    </header>
  );
}
