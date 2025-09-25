import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

test("renders FlowBoard title", () => {
  render(<App />);
  const titleElement = screen.getByText("FlowBoard");
  expect(titleElement).toBeInTheDocument();
});

test("renders all three columns", () => {
  const { container } = render(<App />);

  const todoColumn = container.querySelector('[data-column="todo"]');
  const inProgressColumn = container.querySelector(
    '[data-column="inprogress"]'
  );
  const doneColumn = container.querySelector('[data-column="done"]');

  expect(todoColumn).toBeInTheDocument();
  expect(inProgressColumn).toBeInTheDocument();
  expect(doneColumn).toBeInTheDocument();
});

test("renders filter component", () => {
  render(<App />);
  expect(screen.getByText("Filter tasks:")).toBeInTheDocument();
  expect(screen.getByText("All Tasks")).toBeInTheDocument();
});
