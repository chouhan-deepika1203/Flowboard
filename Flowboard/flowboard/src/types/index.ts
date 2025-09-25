export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  createdAt: Date;
}

export type TaskStatus = "todo" | "inprogress" | "done";

export interface Column {
  id: TaskStatus;
  title: string;
  tasks: Task[];
}

export interface DragState {
  isDragging: boolean;
  draggedTask: Task | null;
  draggedFromColumn: TaskStatus | null;
  dragOverColumn: TaskStatus | null;
}

export interface FilterState {
  activeFilter: TaskStatus | "all";
}

