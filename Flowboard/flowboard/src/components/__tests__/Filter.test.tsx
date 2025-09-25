import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Filter from "../Filter";
import { TaskProvider } from "../../context/TaskContext";

const renderFilterWithProvider = () => {
  return render(
    <TaskProvider>
      <Filter />
    </TaskProvider>
  );
};

describe("Filter Component", () => {
  test("renders all filter options", () => {
    renderFilterWithProvider();
    expect(screen.getByText("All Tasks")).toBeInTheDocument();
    expect(screen.getByText("To Do")).toBeInTheDocument();
    expect(screen.getByText("In Progress")).toBeInTheDocument();
    expect(screen.getByText("Done")).toBeInTheDocument();
  });

  test('shows "All Tasks" as active by default', () => {
    renderFilterWithProvider();
    const allTasksButton = screen.getByText("All Tasks");
    expect(allTasksButton).toHaveClass("filter__option--active");
  });

  test("changes active filter when option is clicked", () => {
    renderFilterWithProvider();
    const todoButton = screen.getByText("To Do");
    fireEvent.click(todoButton);

    expect(todoButton).toHaveClass("filter__option--active");
    expect(screen.getByText("All Tasks")).not.toHaveClass(
      "filter__option--active"
    );
  });

  test("renders filter label", () => {
    renderFilterWithProvider();
    expect(screen.getByText("Filter tasks:")).toBeInTheDocument();
  });

  test("only one filter option is active at a time", () => {
    renderFilterWithProvider();

    // Click on "In Progress"
    const inProgressButton = screen.getByText("In Progress");
    fireEvent.click(inProgressButton);

    // Check that only "In Progress" is active
    expect(inProgressButton).toHaveClass("filter__option--active");
    expect(screen.getByText("All Tasks")).not.toHaveClass(
      "filter__option--active"
    );
    expect(screen.getByText("To Do")).not.toHaveClass("filter__option--active");
    expect(screen.getByText("Done")).not.toHaveClass("filter__option--active");
  });
});

