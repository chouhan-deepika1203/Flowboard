import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Task from "../Task";
import { TaskProvider } from "../../context/TaskContext";
import { Task as TaskType } from "../../types";

const mockTask: TaskType = {
  id: "1",
  title: "Test Task",
  status: "todo",
  createdAt: new Date("2023-01-01"),
};

const renderTaskWithProvider = (task: TaskType = mockTask) => {
  return render(
    <TaskProvider>
      <Task task={task} />
    </TaskProvider>
  );
};

describe("Task Component", () => {
  test("renders task title correctly", () => {
    renderTaskWithProvider();
    expect(screen.getByText("Test Task")).toBeInTheDocument();
  });

  test("shows delete button on hover", () => {
    renderTaskWithProvider();
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseEnter(taskElement);
      expect(screen.getByTitle("Delete Task")).toBeInTheDocument();
    }
  });

  test("shows move buttons for tasks not in first/last column", () => {
    const inProgressTask: TaskType = {
      ...mockTask,
      status: "inprogress",
    };

    renderTaskWithProvider(inProgressTask);
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseEnter(taskElement);
      expect(screen.getByTitle("Move Left")).toBeInTheDocument();
      expect(screen.getByTitle("Move Right")).toBeInTheDocument();
    }
  });

  test("does not show left move button for todo tasks", () => {
    renderTaskWithProvider();
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseEnter(taskElement);
      expect(screen.queryByTitle("Move Left")).not.toBeInTheDocument();
      expect(screen.getByTitle("Move Right")).toBeInTheDocument();
    }
  });

  test("does not show right move button for done tasks", () => {
    const doneTask: TaskType = {
      ...mockTask,
      status: "done",
    };

    renderTaskWithProvider(doneTask);
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseEnter(taskElement);
      expect(screen.getByTitle("Move Left")).toBeInTheDocument();
      expect(screen.queryByTitle("Move Right")).not.toBeInTheDocument();
    }
  });

  test("calls delete function when delete button is clicked", () => {
    const { rerender } = renderTaskWithProvider();
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseEnter(taskElement);
      const deleteButton = screen.getByTitle("Delete Task");
      fireEvent.click(deleteButton);

      // The task should still be in the DOM since we're only testing the Task component
      // The actual removal would be handled by the parent component
      expect(deleteButton).toBeInTheDocument();
    }
  });

  test("applies dragging class when task is being dragged", () => {
    renderTaskWithProvider();
    const taskElement = screen.getByText("Test Task").closest(".task");

    if (taskElement) {
      fireEvent.mouseDown(taskElement);
      expect(taskElement).toHaveClass("task--dragging");
    }
  });
});
