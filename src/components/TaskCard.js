import { useDraggable } from "@dnd-kit/core";
import { useState } from "react";

function TaskCard({ task, setTasks }) {
  const { attributes, listeners, setNodeRef, transform } =
    useDraggable({ id: task.id });

  const style = {
    transform: transform
      ? `translate(${transform.x}px, ${transform.y}px)`
      : undefined
  };

  const [isEditing, setIsEditing] = useState(false);
  const [editTask, setEditTask] = useState({ ...task });

  const now = new Date();
  const due = new Date(task.dueDateTime || "");
  const diffMs = due - now;
  const absMs = Math.abs(diffMs);

  const hours = Math.floor(absMs / (1000 * 60 * 60));
  const minutes = Math.floor(
    (absMs % (1000 * 60 * 60)) / (1000 * 60)
  );

  const isOverdue = diffMs < 0;
  const timeText = task.dueDateTime
    ? isOverdue
      ? `Overdue by: ${hours} hour(s) ${minutes} minute(s)`
      : `Due in: ${hours} hour(s) ${minutes} minute(s)`
    : "No due date";

  const deleteTask = () => {
    setTasks(prev => prev.filter(t => t.id !== task.id));
  };

  const saveEdit = () => {
    setTasks(prev =>
      prev.map(t => (t.id === task.id ? editTask : t))
    );
    setIsEditing(false);
  };

  /* ================= EDIT MODE ================= */
  if (isEditing) {
    return (
      <div className="task-card">
        <input
          value={editTask.title}
          onChange={e =>
            setEditTask({ ...editTask, title: e.target.value })
          }
        />

        <input
          value={editTask.description}
          onChange={e =>
            setEditTask({ ...editTask, description: e.target.value })
          }
        />

        <select
          value={editTask.priority}
          onChange={e =>
            setEditTask({ ...editTask, priority: e.target.value })
          }
        >
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>

        <input
          type="datetime-local"
          value={editTask.dueDateTime || ""}
          onChange={e =>
            setEditTask({ ...editTask, dueDateTime: e.target.value })
          }
        />

        <button onClick={saveEdit}>💾 Save</button>
        <button onClick={() => setIsEditing(false)}>❌ Cancel</button>
      </div>
    );
  }

  /* ================= VIEW MODE ================= */
  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`task-card ${task.priority.toLowerCase()} ${
        isOverdue ? "overdue" : ""
      }`}
    >
      {/* Drag handle */}
      <h3 {...listeners} {...attributes} style={{ cursor: "grab" }}>
        {task.title}
      </h3>

      <p>{task.description}</p>
      <p><b>Priority:</b> {task.priority}</p>
      <p><b>{timeText}</b></p>

      <button onClick={() => setIsEditing(true)}>✏️ Edit</button>
      <button onClick={deleteTask}>🗑 Delete</button>
    </div>
  );
}

export default TaskCard;