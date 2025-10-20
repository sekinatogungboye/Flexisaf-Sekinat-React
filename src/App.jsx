import { useState, useEffect } from "react";
import Header from "./components/Header";
import TodoList from "./components/TodoList";
import TodoForm from "./components/TodoForm";
import "./App.css";

function App() {
  // Load todos from localStorage on first render
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("sekinatTodos");
    if (savedTodos) {
      return JSON.parse(savedTodos);
    } else {
      // default todos
      return [
        "Pray",
        "Go to work (Monday–Friday)",
        "Finish up on my task",
        "Eat healthy 🍲",
        "Take my Frontend Development course on Flexisaf",
        "Say my daily affirmations 🌼",
      ];
    }
  });

  // Save todos to localStorage anytime they change
  useEffect(() => {
    localStorage.setItem("sekinatTodos", JSON.stringify(todos));
  }, [todos]);

  // Add a new todo
  const addTodo = (newTodo) => {
    if (newTodo.trim() !== "") {
      setTodos([...todos, newTodo]);
    }
  };

  // Delete a todo
  const deleteTodo = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  return (
    <div className="app-container">
      <Header />
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo} />
    </div>
  );
}

export default App;
