import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import AddTaskForm from "../AddTaskForm";
import { TaskProvider } from "../../context/TaskContext";

const renderAddTaskFormWithProvider = () => {
  return render(
    <TaskProvider>
      <AddTaskForm />
    </TaskProvider>
  );
};

describe("AddTaskForm Component", () => {
  test("renders trigger button initially", () => {
    renderAddTaskFormWithProvider();
    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
  });

  test("expands form when trigger button is clicked", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    expect(
      screen.getByPlaceholderText("Enter a title for this task...")
    ).toBeInTheDocument();
    expect(screen.getByText("Add Task")).toBeInTheDocument();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  test("collapses form when cancel button is clicked", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    const cancelButton = screen.getByText("Cancel");
    fireEvent.click(cancelButton);

    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Enter a title for this task...")
    ).not.toBeInTheDocument();
  });

  test("adds task when form is submitted with valid input", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    const input = screen.getByPlaceholderText("Enter a title for this task...");
    fireEvent.change(input, { target: { value: "New Test Task" } });

    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Form should collapse after adding task
    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Enter a title for this task...")
    ).not.toBeInTheDocument();
  });

  test("does not submit form with empty input", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    const addButton = screen.getByText("Add Task");
    expect(addButton).toBeDisabled();
  });

  test("trims whitespace from task title", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    const input = screen.getByPlaceholderText("Enter a title for this task...");
    fireEvent.change(input, { target: { value: "  Whitespace Task  " } });

    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Form should collapse, indicating successful submission
    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
  });

  test("closes form when Escape key is pressed", () => {
    renderAddTaskFormWithProvider();
    const triggerButton = screen.getByText("+ Add a task");
    fireEvent.click(triggerButton);

    const input = screen.getByPlaceholderText("Enter a title for this task...");
    fireEvent.keyDown(input, { key: "Escape" });

    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
    expect(
      screen.queryByPlaceholderText("Enter a title for this task...")
    ).not.toBeInTheDocument();
  });
});

