import React from "react";
import { TaskStatus } from "../types";
import Column from "./Column";
import Filter from "./Filter";
import "./Board.css";

const Board: React.FC = () => {
  const columns: Array<{ id: TaskStatus; title: string }> = [
    { id: "todo", title: "To Do" },
    { id: "inprogress", title: "In Progress" },
    { id: "done", title: "Done" },
  ];

  return (
    <div className="board">
      <header className="board__header">
        <h1 className="board__title">FlowBoard</h1>
        <p className="board__subtitle">Manage your tasks with ease</p>
      </header>

      <Filter />

      <div className="board__columns">
        {columns.map((column) => (
          <Column key={column.id} id={column.id} title={column.title} />
        ))}
      </div>
    </div>
  );
};

export default Board;
