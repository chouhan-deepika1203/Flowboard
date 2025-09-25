import React from "react";
import { TaskProvider } from "./context/TaskContext";
import Board from "./components/Board";
import "./App.css";

function App() {
  return (
    <TaskProvider>
      <div className="App">
        <Board />
      </div>
    </TaskProvider>
  );
}

export default App;
