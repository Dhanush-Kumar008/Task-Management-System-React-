import { useState } from "react";

function TaskForm({ setTasks, setPriorityFilter }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDateTime, setDueDateTime] = useState("");

  const addTask = () => {
    if (!title || !dueDateTime) return;

    setTasks(prev => [
      ...prev,
      {
        id: Date.now(),
        title,
        description,
        priority,
        dueDateTime,     // ✅ date + time
        status: "To Do"
      }
    ]);

    setPriorityFilter("All");

    setTitle("");
    setDescription("");
    setDueDateTime("");
  };

  return (
    <div className="task-form">
      <input
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={e => setDescription(e.target.value)}
      />

      <select value={priority} onChange={e => setPriority(e.target.value)}>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      {/* ✅ Date + Time */}
      <input
        type="datetime-local"
        value={dueDateTime}
        onChange={e => setDueDateTime(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>
    </div>
  );
}

export default TaskForm;