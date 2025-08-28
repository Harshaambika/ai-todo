import React, { useState, useEffect } from "react";
import { processTask } from "./ai";
import "./App.css";

function App() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [dateTime, setDateTime] = useState("");

  // Update current date and time every second
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setDateTime(now.toLocaleString());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddTask = async () => {
    if (!task.trim()) return;

    // Call AI to suggest priority
    let priority = "";
    try {
      priority = await processTask(task);
    } catch (err) {
      priority = "Error getting AI suggestion";
      console.error(err);
    }

    setTasks([...tasks, { text: task, priority }]);
    setTask(""); // clear input
  };

  return (
    <div className="app-container">
      <h1>AI Todo App</h1>
      <p className="datetime">{dateTime}</p>

      <div className="task-input">
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={handleAddTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map((t, index) => (
          <li key={index}>
            {t.text} - <strong>{t.priority}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
