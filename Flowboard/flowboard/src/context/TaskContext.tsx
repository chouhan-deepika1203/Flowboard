import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  ReactNode,
} from "react";
import { Task, TaskStatus, DragState, FilterState } from "../types";
import { generateId } from "../utils/generateId";

interface TaskState {
  tasks: Task[];
  dragState: DragState;
  filterState: FilterState;
}

type TaskAction =
  | { type: "ADD_TASK"; payload: { title: string } }
  | { type: "DELETE_TASK"; payload: { taskId: string } }
  | { type: "MOVE_TASK"; payload: { taskId: string; newStatus: TaskStatus } }
  | { type: "SET_DRAG_STATE"; payload: Partial<DragState> }
  | { type: "SET_FILTER"; payload: { filter: TaskStatus | "all" } }
  | { type: "LOAD_TASKS"; payload: { tasks: Task[] } };

const initialState: TaskState = {
  tasks: [],
  dragState: {
    isDragging: false,
    draggedTask: null,
    draggedFromColumn: null,
    dragOverColumn: null,
  },
  filterState: {
    activeFilter: "all",
  },
};

const taskReducer = (state: TaskState, action: TaskAction): TaskState => {
  switch (action.type) {
    case "ADD_TASK":
      const newTask: Task = {
        id: generateId(),
        title: action.payload.title,
        status: "todo",
        createdAt: new Date(),
      };
      return {
        ...state,
        tasks: [...state.tasks, newTask],
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload.taskId),
      };

    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.taskId
            ? { ...task, status: action.payload.newStatus }
            : task
        ),
      };

    case "SET_DRAG_STATE":
      return {
        ...state,
        dragState: { ...state.dragState, ...action.payload },
      };

    case "SET_FILTER":
      return {
        ...state,
        filterState: { activeFilter: action.payload.filter },
      };

    case "LOAD_TASKS":
      return {
        ...state,
        tasks: action.payload.tasks,
      };

    default:
      return state;
  }
};

interface TaskContextType {
  state: TaskState;
  addTask: (title: string) => void;
  deleteTask: (taskId: string) => void;
  moveTask: (taskId: string, newStatus: TaskStatus) => void;
  setDragState: (dragState: Partial<DragState>) => void;
  setFilter: (filter: TaskStatus | "all") => void;
  getFilteredTasks: (status: TaskStatus) => Task[];
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export const useTaskContext = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error("useTaskContext must be used within a TaskProvider");
  }
  return context;
};

interface TaskProviderProps {
  children: ReactNode;
}

export const TaskProvider: React.FC<TaskProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(taskReducer, initialState);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem("flowboard-tasks");
    if (savedTasks) {
      try {
        const parsedTasks = JSON.parse(savedTasks).map((task: any) => ({
          ...task,
          createdAt: new Date(task.createdAt),
        }));
        dispatch({ type: "LOAD_TASKS", payload: { tasks: parsedTasks } });
      } catch (error) {
        console.error("Error loading tasks from localStorage:", error);
      }
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem("flowboard-tasks", JSON.stringify(state.tasks));
  }, [state.tasks]);

  const addTask = (title: string) => {
    dispatch({ type: "ADD_TASK", payload: { title } });
  };

  const deleteTask = (taskId: string) => {
    dispatch({ type: "DELETE_TASK", payload: { taskId } });
  };

  const moveTask = (taskId: string, newStatus: TaskStatus) => {
    dispatch({ type: "MOVE_TASK", payload: { taskId, newStatus } });
  };

  const setDragState = (dragState: Partial<DragState>) => {
    dispatch({ type: "SET_DRAG_STATE", payload: dragState });
  };

  const setFilter = (filter: TaskStatus | "all") => {
    dispatch({ type: "SET_FILTER", payload: { filter } });
  };

  const getFilteredTasks = (status: TaskStatus): Task[] => {
    const tasksForStatus = state.tasks.filter((task) => task.status === status);

    if (state.filterState.activeFilter === "all") {
      return tasksForStatus;
    }

    return state.filterState.activeFilter === status ? tasksForStatus : [];
  };

  const contextValue: TaskContextType = {
    state,
    addTask,
    deleteTask,
    moveTask,
    setDragState,
    setFilter,
    getFilteredTasks,
  };

  return (
    <TaskContext.Provider value={contextValue}>{children}</TaskContext.Provider>
  );
};
