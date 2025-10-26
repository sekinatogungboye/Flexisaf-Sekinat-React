import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";

// 🔹 Container for the full app
const Container = styled.div`
  background-color: #e3f2fd;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px;
  font-family: "Poppins", sans-serif;
`;

// 🔹 Notebook look
const Notepad = styled.div`
  background: #ffffff;
  width: 90%;
  max-width: 500px;
  padding: 30px;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  border-left: 6px solid #0077cc;
  transition: all 0.3s ease-in-out;

  &:hover {
    transform: translateY(-3px);
  }
`;

// 🔹 Header
const Header = styled.h1`
  color: #0077cc;
  text-align: center;
  font-size: 1.9rem;
  font-weight: 600;
  margin-bottom: 20px;
  letter-spacing: 0.5px;
`;

// 🔹 Form Section
const InputSection = styled.form`
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  gap: 10px;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 10px 12px;
  border: 2px solid #0077cc;
  border-radius: 8px;
  outline: none;
  font-size: 1rem;
  transition: 0.3s;

  &:focus {
    border-color: #005fa3;
    box-shadow: 0 0 5px rgba(0, 119, 204, 0.3);
  }
`;

const AddButton = styled.button`
  background-color: #0077cc;
  color: white;
  padding: 10px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.3s ease;

  &:hover {
    background-color: #005fa3;
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.97);
  }
`;

// 🔹 Todo List with animations
const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`;

const List = styled.ul`
  list-style: none;
  padding: 0;
`;

const ListItem = styled.li`
  background: ${(props) => (props.completed ? "#d4edda" : "#f8f9fa")};
  border: 1px solid #cce5ff;
  padding: 12px 15px;
  margin-bottom: 10px;
  border-radius: 8px;
  font-size: 1rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.3s;
  animation: ${fadeIn} 0.3s ease forwards;

  &:hover {
    background: #e9f5ff;
  }
`;

const TodoText = styled.span`
  text-decoration: ${(props) => (props.completed ? "line-through" : "none")};
  color: ${(props) => (props.completed ? "#6c757d" : "#333")};
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    color: #0077cc;
  }
`;

const DeleteButton = styled.button`
  background: #ff4d4d;
  color: white;
  border: none;
  border-radius: 6px;
  padding: 6px 10px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: #cc0000;
  }
`;

export default function App() {
  // 🔹 Load todos from localStorage
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("styledTodos");
    return saved
      ? JSON.parse(saved)
      : [
          "Pray",
          "Go to work (Monday–Friday)",
          "Finish up my tasks",
          "Eat healthy 🍲",
          "Take my Frontend Dev course on Flexisaf",
          "Say my daily affirmations 🌼",
        ];
  });

  const [input, setInput] = useState("");

  // 🔹 Save todos to localStorage
  useEffect(() => {
    localStorage.setItem("styledTodos", JSON.stringify(todos));
  }, [todos]);

  // 🔹 Add todo
  const addTodo = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      setTodos([...todos, input]);
      setInput("");
    }
  };

  // 🔹 Delete todo
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };

  // 🔹 Toggle complete
  const toggleComplete = (index) => {
    const newTodos = todos.map((todo, i) =>
      i === index ? { text: todo.text || todo, completed: !todo.completed } : todo
    );
    setTodos(newTodos);
  };

  return (
    <Container>
      <Notepad>
        <Header>🗒️ Sekinat’s Weekly To-Do List</Header>

        <InputSection onSubmit={addTodo}>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add something productive..."
          />
          <AddButton type="submit">Add</AddButton>
        </InputSection>

        <List>
          {todos.map((todo, index) => (
            <ListItem
              key={index}
              completed={todo.completed}
              onClick={() => toggleComplete(index)}
            >
              <TodoText completed={todo.completed}>
                {todo.text || todo}
              </TodoText>
              <DeleteButton onClick={() => deleteTodo(index)}>
                Delete
              </DeleteButton>
            </ListItem>
          ))}
        </List>
      </Notepad>
    </Container>
  );
}
