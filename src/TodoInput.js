import React, { useState } from "react";

export default function TodoInput({ addTask }) {
  const [task, setTask] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleAdd = () => {
    addTask(task, dueDate);
    setTask("");
    setDueDate("");
  };

  return (
    <div className="flex gap-2 mb-4">
      <input
        type="text"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
        className="border p-2 rounded flex-1"
      />
      <input
        type="datetime-local"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="border p-2 rounded"
      />
      <button onClick={handleAdd} className="bg-blue-500 text-white p-2 rounded">
        Add
      </button>
    </div>
  );
}
