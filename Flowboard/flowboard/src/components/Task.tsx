import React from "react";
import { Task as TaskType, TaskStatus } from "../types";
import { useTaskContext } from "../context/TaskContext";
import "./Task.css";

interface TaskProps {
  task: TaskType;
}

const Task: React.FC<TaskProps> = ({ task }) => {
  const { deleteTask, moveTask, setDragState, state } = useTaskContext();

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();

    setDragState({
      isDragging: true,
      draggedTask: task,
      draggedFromColumn: task.status,
    });

    const handleMouseMove = (e: MouseEvent) => {
      // Find the column element under the cursor
      const elementUnderCursor = document.elementFromPoint(
        e.clientX,
        e.clientY
      );
      const columnElement = elementUnderCursor?.closest("[data-column]");
      const columnId = columnElement?.getAttribute("data-column") as TaskStatus;

      setDragState({
        isDragging: true,
        draggedTask: task,
        draggedFromColumn: task.status,
        dragOverColumn: columnId || null,
      });
    };

    const handleMouseUp = (e: MouseEvent) => {
      const elementUnderCursor = document.elementFromPoint(
        e.clientX,
        e.clientY
      );
      const columnElement = elementUnderCursor?.closest("[data-column]");
      const targetColumnId = columnElement?.getAttribute(
        "data-column"
      ) as TaskStatus;

      if (targetColumnId && targetColumnId !== task.status) {
        moveTask(task.id, targetColumnId);
      }

      setDragState({
        isDragging: false,
        draggedTask: null,
        draggedFromColumn: null,
        dragOverColumn: null,
      });

      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    deleteTask(task.id);
  };

  const handleMoveLeft = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (task.status === "inprogress") {
      moveTask(task.id, "todo");
    } else if (task.status === "done") {
      moveTask(task.id, "inprogress");
    }
  };

  const handleMoveRight = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (task.status === "todo") {
      moveTask(task.id, "inprogress");
    } else if (task.status === "inprogress") {
      moveTask(task.id, "done");
    }
  };

  const isBeingDragged = state.dragState.draggedTask?.id === task.id;
  const canMoveLeft = task.status !== "todo";
  const canMoveRight = task.status !== "done";

  return (
    <div
      className={`task ${isBeingDragged ? "task--dragging" : ""}`}
      onMouseDown={handleMouseDown}
      data-task-id={task.id}
    >
      <div className="task__content">
        <h4 className="task__title">{task.title}</h4>
        <div className="task__actions">
          {canMoveLeft && (
            <button
              className="task__button task__button--move"
              onClick={handleMoveLeft}
              title="Move Left"
            >
              ←
            </button>
          )}
          {canMoveRight && (
            <button
              className="task__button task__button--move"
              onClick={handleMoveRight}
              title="Move Right"
            >
              →
            </button>
          )}
          <button
            className="task__button task__button--delete"
            onClick={handleDelete}
            title="Delete Task"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
};

export default Task;
