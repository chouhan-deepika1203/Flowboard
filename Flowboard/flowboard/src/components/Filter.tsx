import React from "react";
import { useTaskContext } from "../context/TaskContext";
import { TaskStatus } from "../types";
import "./Filter.css";

const Filter: React.FC = () => {
  const { state, setFilter } = useTaskContext();
  const { filterState } = state;

  const filterOptions: Array<{
    value: TaskStatus | "all";
    label: string;
  }> = [
    { value: "all", label: "All Tasks" },
    { value: "todo", label: "To Do" },
    { value: "inprogress", label: "In Progress" },
    { value: "done", label: "Done" },
  ];

  const handleFilterChange = (filterValue: TaskStatus | "all") => {
    setFilter(filterValue);
  };

  return (
    <div className="filter">
      <span className="filter__label">Filter tasks:</span>
      <div className="filter__options">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            className={`filter__option ${
              filterState.activeFilter === option.value
                ? "filter__option--active"
                : ""
            }`}
            onClick={() => handleFilterChange(option.value)}
            type="button"
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
