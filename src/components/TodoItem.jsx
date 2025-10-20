function TodoItem({ todo, deleteTodo }) {
  return (
    <li className="todo-item">
      📝 {todo}
      <button className="delete-btn" onClick={deleteTodo}>
        ✖
      </button>
    </li>
  );
}

export default TodoItem;
