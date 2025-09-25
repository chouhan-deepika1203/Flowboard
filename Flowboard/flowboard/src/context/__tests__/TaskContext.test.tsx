import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { TaskProvider, useTaskContext } from "../TaskContext";
import { TaskStatus } from "../../types";

// Test component to access context
const TestComponent: React.FC = () => {
  const { state, addTask, deleteTask, moveTask, setFilter, getFilteredTasks } =
    useTaskContext();

  return (
    <div>
      <div data-testid="task-count">{state.tasks.length}</div>
      <div data-testid="filter">{state.filterState.activeFilter}</div>
      <div data-testid="todo-tasks">{getFilteredTasks("todo").length}</div>
      <div data-testid="inprogress-tasks">
        {getFilteredTasks("inprogress").length}
      </div>
      <div data-testid="done-tasks">{getFilteredTasks("done").length}</div>

      <button onClick={() => addTask("Test Task")}>Add Task</button>
      <button onClick={() => setFilter("todo")}>Filter Todo</button>
      <button onClick={() => setFilter("all")}>Filter All</button>

      {state.tasks.map((task) => (
        <div key={task.id}>
          <span data-testid={`task-${task.id}`}>{task.title}</span>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
          <button onClick={() => moveTask(task.id, "inprogress")}>
            Move to Progress
          </button>
        </div>
      ))}
    </div>
  );
};

const renderTestComponent = () => {
  return render(
    <TaskProvider>
      <TestComponent />
    </TaskProvider>
  );
};

describe("TaskContext", () => {
  beforeEach(() => {
    // Clear localStorage before each test
    localStorage.clear();
  });

  test("provides initial state correctly", () => {
    renderTestComponent();
    expect(screen.getByTestId("task-count")).toHaveTextContent("0");
    expect(screen.getByTestId("filter")).toHaveTextContent("all");
    expect(screen.getByTestId("todo-tasks")).toHaveTextContent("0");
  });

  test("adds task correctly", () => {
    renderTestComponent();
    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    expect(screen.getByTestId("task-count")).toHaveTextContent("1");
    expect(screen.getByTestId("todo-tasks")).toHaveTextContent("1");
    expect(screen.getByText("Test Task")).toBeInTheDocument();
  });

  test("deletes task correctly", () => {
    renderTestComponent();

    // Add a task first
    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Then delete it
    const deleteButton = screen.getByText("Delete");
    fireEvent.click(deleteButton);

    expect(screen.getByTestId("task-count")).toHaveTextContent("0");
    expect(screen.queryByText("Test Task")).not.toBeInTheDocument();
  });

  test("moves task correctly", () => {
    renderTestComponent();

    // Add a task first
    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Move it to in progress
    const moveButton = screen.getByText("Move to Progress");
    fireEvent.click(moveButton);

    expect(screen.getByTestId("todo-tasks")).toHaveTextContent("0");
    expect(screen.getByTestId("inprogress-tasks")).toHaveTextContent("1");
  });

  test("filters tasks correctly", () => {
    renderTestComponent();

    // Add a task
    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Move it to in progress
    const moveButton = screen.getByText("Move to Progress");
    fireEvent.click(moveButton);

    // Filter to show only todo tasks
    const filterTodoButton = screen.getByText("Filter Todo");
    fireEvent.click(filterTodoButton);

    expect(screen.getByTestId("filter")).toHaveTextContent("todo");
    expect(screen.getByTestId("todo-tasks")).toHaveTextContent("0");
    expect(screen.getByTestId("inprogress-tasks")).toHaveTextContent("0"); // Should be empty due to filter
  });

  test("persists tasks to localStorage", () => {
    renderTestComponent();

    const addButton = screen.getByText("Add Task");
    fireEvent.click(addButton);

    // Check that task was saved to localStorage
    const savedTasks = localStorage.getItem("flowboard-tasks");
    expect(savedTasks).toBeTruthy();

    const parsedTasks = JSON.parse(savedTasks!);
    expect(parsedTasks).toHaveLength(1);
    expect(parsedTasks[0].title).toBe("Test Task");
  });

  test("loads tasks from localStorage on mount", () => {
    // Pre-populate localStorage
    const testTasks = [
      {
        id: "test-id",
        title: "Saved Task",
        status: "todo",
        createdAt: new Date().toISOString(),
      },
    ];
    localStorage.setItem("flowboard-tasks", JSON.stringify(testTasks));

    renderTestComponent();

    expect(screen.getByTestId("task-count")).toHaveTextContent("1");
    expect(screen.getByText("Saved Task")).toBeInTheDocument();
  });

  test("throws error when used outside provider", () => {
    // Suppress console.error for this test
    const originalError = console.error;
    console.error = jest.fn();

    expect(() => {
      render(<TestComponent />);
    }).toThrow("useTaskContext must be used within a TaskProvider");

    console.error = originalError;
  });
});

