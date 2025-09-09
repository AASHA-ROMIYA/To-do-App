import { useState, useEffect } from "react";
import "./ToDoPage.css";

export function ToDoPage() {
  const [Todolist, setTodolist] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(Todolist));
  }, [Todolist]);

  const handleAdd = () => {
    if (!text.trim() || !date) {
      alert("Please enter both title and date!");
      return;
    }

    const list = {
      id: Date.now(), 
      title: text,
      date: date,
    };

    setTodolist((prev) => [...prev, list]);
    setText("");
    setDate("");
  };

  const handleDelete = (id) => {
    setTodolist((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    setTodolist([]);
    localStorage.removeItem("todos");
  };

  return (
    <div className="container">
        <h1>To Do List</h1>
      <div className="input-container">
        <input
          type="text"
          className="text-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="date"
          className="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        <button type="submit" className="add-btn" onClick={handleAdd}>
          Add
        </button>
        <button onClick={handleClearAll}>Clear All</button>
      </div>

      {Todolist.length === 0 ? (
        <div>List is Empty!!</div>
        ) : (
        <div className="todo-list">
            {Todolist.map((list) => (
            <div className="todo-item" key={list.id}>
                <div className="todo-left">
                <div className="todo-title">{list.title}</div>
                <div className="todo-date">{list.date}</div>
                </div>
                <button className="delete-btn" onClick={() => handleDelete(list.id)}>Delete</button>
            </div>
            ))}
        </div>
        )}
    </div>
  );
}
