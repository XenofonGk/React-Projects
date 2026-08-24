import { TodoCard } from "./TodoCard";

export function TodoList(props) {
  const { todos, selectedTab, handleCompleteTodo, handleDeleteTodo  } = props;
  const tab = selectedTab;
  
  const filteredTodosList =
    tab === "All"
      ? todos
      : tab === "Completed"
        ? todos.filter((val) => val.complete)
        : todos.filter((val) => !val.complete);

  return (
    <>
      {filteredTodosList.map((todo, todoIndex) => {
        return <TodoCard key={todoIndex} 
        todoIndex={todos.findIndex(val => val.input == todo.input)} todo={todo} {...props} />;
      })}
    </>
  );
}
