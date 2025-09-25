import React, { useState, useRef, useEffect } from "react";
import { useTaskContext } from "../context/TaskContext";
import "./AddTaskForm.css";

const AddTaskForm: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const { addTask } = useTaskContext();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isExpanded && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isExpanded]);

  const handleExpand = () => {
    setIsExpanded(true);
  };

  const handleCancel = () => {
    setIsExpanded(false);
    setTaskTitle("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = taskTitle.trim();
    if (trimmedTitle) {
      addTask(trimmedTitle);
      setTaskTitle("");
      setIsExpanded(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") {
      handleCancel();
    }
  };

  if (!isExpanded) {
    return (
      <button
        className="add-task-form__trigger"
        onClick={handleExpand}
        type="button"
      >
        + Add a task
      </button>
    );
  }

  return (
    <form className="add-task-form" onSubmit={handleSubmit}>
      <input
        ref={inputRef}
        type="text"
        className="add-task-form__input"
        placeholder="Enter a title for this task..."
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <div className="add-task-form__actions">
        <button
          type="submit"
          className="add-task-form__submit"
          disabled={!taskTitle.trim()}
        >
          Add Task
        </button>
        <button
          type="button"
          className="add-task-form__cancel"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddTaskForm;
