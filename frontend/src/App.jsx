import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css'; // อย่าลืม Import ไฟล์ CSS เข้ามาด้วยนะครับ

// const API_URL = "http://localhost:5000/tasks";
const API_URL = "https://pawarit-special-tropics.onrender.com/tasks";

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (err) {
      console.error("ไม่สามารถดึงข้อมูลได้:", err);
    }
  };

  const addTask = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    try {
      const res = await axios.post(API_URL, { text: input });
      setTasks([res.data, ...tasks]);
      setInput("");
    } catch (err) {
      console.error("Add failed:", err);
    }
  };

  const toggleTask = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter(t => t._id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">To-Do List</h1>

      <form className="task-form" onSubmit={addTask}>
        <input
          className="task-input"
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="กรอกชื่องานที่นี่..."
        />
        <button className="btn-add" type="submit">Add Task</button>
      </form>

      <hr className="divider" />

      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className="task-item">
            <span
              onClick={() => toggleTask(task._id)}
              className={`task-text ${task.completed ? 'completed' : ''}`}
            >
              {task.text}
            </span>
            <button 
              className="btn-delete" 
              onClick={() => deleteTask(task._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="empty-message">🎉 ไม่มีรายการงานค้างอยู่</p>
      )}
    </div>
  );
}

export default App;