import TodoItem from "./TodoItem";

function TodoList({ todos, deleteTodo }) {
  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <TodoItem key={index} todo={todo} deleteTodo={() => deleteTodo(index)} />
      ))}
    </ul>
  );
}

export default TodoList;
