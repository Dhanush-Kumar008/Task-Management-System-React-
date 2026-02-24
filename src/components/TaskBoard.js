import { DndContext, useDroppable } from "@dnd-kit/core";
import TaskCard from "./TaskCard";

const statuses = ["To Do", "In Progress", "Completed"];

function Column({ id, children }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="column">
      <h3>{id}</h3>
      {children}
    </div>
  );
}

function TaskBoard({ tasks, setTasks }) {
  const handleDragEnd = (event) => {
    const { active, over } = event;
    if (!over) return;

    setTasks(tasks.map(task =>
      task.id === active.id
        ? { ...task, status: over.id }
        : task
    ));
  };

  return (
    <DndContext onDragEnd={handleDragEnd}>
      <div className="board">
        {statuses.map(status => (
          <Column key={status} id={status}>
            {tasks
              .filter(task => task.status === status)
              .map(task => (
              <TaskCard key={task.id} task={task} setTasks={setTasks} />              ))}
          </Column>
        ))}
      </div>
    </DndContext>
  );
}

export default TaskBoard;