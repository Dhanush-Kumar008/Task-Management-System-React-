# 🗂️ Task Management System (React)

A modern **Task Management System** built using **React** that helps users efficiently create, organize, track, and manage tasks using a **Kanban-style workflow**.

---

## 📌 Project Description

The **Task Management System** is a React-based web application designed to manage tasks beyond a simple to-do list.  
Users can create tasks with complete details such as **task title, description, priority level (High / Medium / Low), and due date with time**.

Tasks are displayed in a **Kanban board** with three stages:
- **To Do**
- **In Progress**
- **Completed**

Users can move tasks between these stages using **drag and drop**, making task tracking intuitive and visual.

The application includes **search functionality based on task name**, allowing users to quickly locate specific tasks. It also supports **priority-based filtering along with task name search**, helping users focus on important and urgent tasks.

Users can **edit task details at any time**, including title, description, priority, and due date, and can **delete tasks** when they are no longer required.

To improve productivity, the system displays the **remaining time in hours and minutes**, highlights **overdue tasks in red**, and triggers a **one-time reminder notification when half of the task time has passed**.  
The application also supports **dark/light mode** and stores data using **browser localStorage**, ensuring tasks persist even after page refresh.

---

## ✨ Features

- ✅ Create tasks with:
  - Task title
  - Description
  - Priority (High / Medium / Low)
  - Due date & time
- 📝 Edit task details (title, description, priority, due date)
- 🗑️ Delete tasks
- 📦 Drag and drop tasks between columns (Kanban board)
- 🔍 Search tasks by task name
- 🎯 Filter tasks by priority along with task name
- ⏰ Displays remaining time in **hours and minutes**
- 🚨 Overdue tasks highlighted visually in red
- 🔔 One-time reminder when **half of the task duration is completed**
- 🌙 Dark / Light mode support
- 💾 Persistent data using **localStorage**
- 📱 Responsive and clean UI

---

## 🛠️ Tech Stack

- **Frontend:** React (Functional Components)
- **State Management:** React Hooks (`useState`, `useEffect`)
- **Drag & Drop:** `@dnd-kit`
- **Styling:** CSS
- **Storage:** Browser `localStorage`

---

## live demo (vercel link)
https://task-management-system-react-one.vercel.app/
