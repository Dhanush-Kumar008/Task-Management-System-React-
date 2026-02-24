import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskBoard from "./components/TaskBoard";
import SearchFilter from "./components/SearchFilter";

function App() {
  const [tasks, setTasks] = useState([]);
  const [theme, setTheme] = useState("light");
  const [search, setSearch] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("All");

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("tasks"));
    if (saved) setTasks(saved);
  }, []);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // 🔔 Half-time notification (ONLY ONCE)
  useEffect(() => {
    const now = new Date();

    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (!task.dueDateTime || task.notified) return task;

        const createdTime = new Date(task.id); // id = Date.now()
        const dueTime = new Date(task.dueDateTime);

        const totalDuration = dueTime - createdTime;
        const remaining = dueTime - now;

        if (remaining <= totalDuration / 2 && remaining > 0) {
          alert(
            `⏰ Task Reminder (Half Time Passed)\n\n` +
            `Title: ${task.title}\n` +
            `Description: ${task.description}\n` +
            `Priority: ${task.priority}\n` +
            `Due: ${dueTime.toLocaleString()}\n\n` +
            `Please start working on it!`
          );

          return { ...task, notified: true }; // ✅ notify only once
        }

        return task;
      })
    );
  }, [tasks]);

  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(search.toLowerCase()) &&
    (priorityFilter === "All" || task.priority === priorityFilter)
  );

  const completed = tasks.filter(t => t.status === "Completed").length;
  const progress = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className={`app ${theme}`}>
      <h1>Task Management System</h1>

      <button onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
        Toggle {theme === "light" ? "Dark" : "Light"} Mode
      </button>

      <p>Progress: {progress}%</p>

      <SearchFilter
        setSearch={setSearch}
        setPriorityFilter={setPriorityFilter}
      />

      <TaskForm
        setTasks={setTasks}
        setPriorityFilter={setPriorityFilter}
      />

      <TaskBoard tasks={filteredTasks} setTasks={setTasks} />
    </div>
  );
}

export default App;