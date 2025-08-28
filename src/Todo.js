import { useState, useEffect } from "react";
import { db } from "./firebase";
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy } from "firebase/firestore";


export default function Todo() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const tasksCollection = collection(db, "tasks");

  // Fetch tasks in real-time
  useEffect(() => {
    const q = query(tasksCollection, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setTasks(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  // Add a task
  const addTask = async () => {
    if (!input) return;
    await addDoc(tasksCollection, {
      text: input,
      createdAt: new Date()
    });
    setInput("");
  };

  // Delete a task
  const deleteTask = async (id) => {
    await deleteDoc(doc(db, "tasks", id));
  };

  return (
    <div style={{ maxWidth: "400px", margin: "20px auto", textAlign: "center" }}>
      <h2>My Todo List</h2>
      <div style={{ display: "flex", marginBottom: "10px" }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task"
          style={{ flex: 1, padding: "8px" }}
        />
        <button onClick={addTask} style={{ padding: "8px 12px" }}>Add</button>
      </div>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map(task => (
          <li key={task.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px", border: "1px solid #ccc", padding: "6px 10px", borderRadius: "4px" }}>
            <span>{task.text}</span>
            <button onClick={() => deleteTask(task.id)} style={{ color: "red" }}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
