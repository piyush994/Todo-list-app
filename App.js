import React, { useState, useEffect } from "react";
import "./App.css";
import DarkMode from "./components/DarkMode";

function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Load todos from localStorage on mount
  useEffect(() => {
    const data = localStorage.getItem("todos");

    if (data !== null) {
      setTodos(JSON.parse(data));
    }
  }, []);


  // Save data whenever todos change
  useEffect(() => {
    if (todos.length > 0) {
      localStorage.setItem("todos", JSON.stringify(todos));
    }
  }, [todos]);

  // Apply dark mode to the whole page
  useEffect(() => {
    if (darkMode) document.body.classList.add("dark");
    else document.body.classList.remove("dark");
  }, [darkMode]);

  const toggleMode = () => setDarkMode(!darkMode);

  const addTask = () => {
    if (!task.trim()) return;

    const newTodo = { text: task.trim(), completed: false };
    setTodos([...todos, newTodo]);
    setTask("");
  };

  const toggleComplete = (index) => {
    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updated);
  };

  const editTask = (index) => {
    const newText = prompt("Edit task", todos[index].text);
    if (!newText) return;

    const updated = todos.map((todo, i) =>
      i === index ? { ...todo, text: newText } : todo
    );
    setTodos(updated);
  };

  const deleteTask = (index) => {
    const updated = todos.filter((_, i) => i !== index);
    setTodos(updated);
  };

  const clearAll = () => setTodos([]);

  return (
    <div className="container">
      <h1>Todo App</h1>

      <DarkMode darkMode={darkMode} toggleMode={toggleMode} />

      <br /><br />

      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />

      <button className="btn-add" onClick={addTask}>
        Add
      </button>

      <ul>
        {todos.map((todo, index) => (
          <li key={index}>
            <div className="todo-item">
              <span className={todo.completed ? "todo-text completed" : "todo-text"}>
                {todo.text}
              </span>

              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleComplete(index)}
              /> </div>
            <div className="todo-buttons">
              <button onClick={() => editTask(index)}>Edit</button>
              <button onClick={() => deleteTask(index)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>

      <button onClick={clearAll}>Clear All</button>
    </div>
  );
}

export default App;