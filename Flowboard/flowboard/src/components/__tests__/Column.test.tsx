import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Column from "../Column";
import { TaskProvider } from "../../context/TaskContext";

const renderColumnWithProvider = (
  id: "todo" | "inprogress" | "done",
  title: string
) => {
  return render(
    <TaskProvider>
      <Column id={id} title={title} />
    </TaskProvider>
  );
};

describe("Column Component", () => {
  test("renders column title correctly", () => {
    renderColumnWithProvider("todo", "To Do");
    expect(screen.getByText("To Do")).toBeInTheDocument();
  });

  test("shows task count badge", () => {
    renderColumnWithProvider("todo", "To Do");
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("shows add task form only in todo column", () => {
    renderColumnWithProvider("todo", "To Do");
    expect(screen.getByText("+ Add a task")).toBeInTheDocument();
  });

  test("does not show add task form in other columns", () => {
    renderColumnWithProvider("inprogress", "In Progress");
    expect(screen.queryByText("+ Add a task")).not.toBeInTheDocument();
  });

  test("shows empty state message when no tasks", () => {
    renderColumnWithProvider("inprogress", "In Progress");
    expect(screen.getByText("No tasks yet")).toBeInTheDocument();
  });

  test("shows different empty state message for todo column", () => {
    renderColumnWithProvider("todo", "To Do");
    expect(screen.getByText("Add your first task above")).toBeInTheDocument();
  });

  test("has correct data-column attribute", () => {
    const { container } = renderColumnWithProvider("todo", "To Do");
    const columnElement = container.querySelector('[data-column="todo"]');
    expect(columnElement).toBeInTheDocument();
  });

  test("applies drag-over class when appropriate", () => {
    const { container } = renderColumnWithProvider("todo", "To Do");
    const columnElement = container.querySelector(".column");
    expect(columnElement).not.toHaveClass("column--drag-over");
  });
});

