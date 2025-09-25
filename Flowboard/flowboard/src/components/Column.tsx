import React, { useState } from "react";
import { TaskStatus } from "../types";
import { useTaskContext } from "../context/TaskContext";
import Task from "./Task";
import AddTaskForm from "./AddTaskForm";
import "./Column.css";

interface ColumnProps {
  id: TaskStatus;
  title: string;
}

const Column: React.FC<ColumnProps> = ({ id, title }) => {
  const { getFilteredTasks, state, moveTask } = useTaskContext();
  const [isDraggedOver, setIsDraggedOver] = useState(false);

  const tasks = getFilteredTasks(id);
  const { dragState } = state;

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleMouseEnter = () => {
    if (dragState.isDragging && dragState.draggedTask?.status !== id) {
      setIsDraggedOver(true);
    }
  };

  const handleMouseLeave = () => {
    setIsDraggedOver(false);
  };

  const handleDrop = () => {
    if (dragState.draggedTask && dragState.draggedTask.status !== id) {
      moveTask(dragState.draggedTask.id, id);
    }
    setIsDraggedOver(false);
  };

  const isHighlighted =
    dragState.isDragging &&
    dragState.dragOverColumn === id &&
    dragState.draggedTask?.status !== id;

  return (
    <div
      className={`column ${
        isDraggedOver || isHighlighted ? "column--drag-over" : ""
      }`}
      data-column={id}
      onDragOver={handleDragOver}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleDrop}
    >
      <div className="column__header">
        <h2 className="column__title">{title}</h2>
        <span className="column__count">{tasks.length}</span>
      </div>

      {id === "todo" && <AddTaskForm />}

      <div className="column__tasks">
        {tasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
        {tasks.length === 0 && (
          <div className="column__empty">
            {id === "todo" ? "Add your first task above" : "No tasks yet"}
          </div>
        )}
      </div>
    </div>
  );
};

export default Column;

