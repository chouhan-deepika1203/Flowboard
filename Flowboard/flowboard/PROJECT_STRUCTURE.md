# Project Structure

This document explains the organization and structure of the FlowBoard application.

## 📁 Directory Overview

```
flowboard/
├── public/                 # Static assets
│   ├── index.html         # HTML template
│   ├── favicon.ico        # App icon
│   └── manifest.json      # PWA manifest
├── src/                   # Source code
│   ├── components/        # React components
│   │   ├── __tests__/     # Component tests
│   │   ├── Board.tsx      # Main board component
│   │   ├── Board.css      # Board styles
│   │   ├── Column.tsx     # Column component
│   │   ├── Column.css     # Column styles
│   │   ├── Task.tsx       # Task component
│   │   ├── Task.css       # Task styles
│   │   ├── AddTaskForm.tsx # Task creation form
│   │   ├── AddTaskForm.css # Form styles
│   │   ├── Filter.tsx     # Filter component
│   │   └── Filter.css     # Filter styles
│   ├── context/           # React Context
│   │   ├── __tests__/     # Context tests
│   │   └── TaskContext.tsx # Task state management
│   ├── types/             # TypeScript definitions
│   │   └── index.ts       # Type definitions
│   ├── utils/             # Utility functions
│   │   └── generateId.ts  # ID generation utility
│   ├── App.tsx            # Root component
│   ├── App.css            # App styles
│   ├── index.tsx          # Entry point
│   └── index.css          # Global styles
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── README.md              # Project documentation
├── ARCHITECTURE.md        # Architecture decisions
├── PROJECT_STRUCTURE.md   # This file
├── CHAT_HISTORY.md        # AI development log
└── TEST_STRATEGY.md       # Testing approach
```

## 🧩 Component Architecture

### Core Components

#### `Board.tsx`

- **Purpose**: Main container component that orchestrates the entire Kanban board
- **Responsibilities**:
  - Renders the board header with title and subtitle
  - Includes the Filter component
  - Renders all three columns (To Do, In Progress, Done)
  - Provides the main layout structure
- **Dependencies**: Column, Filter components

#### `Column.tsx`

- **Purpose**: Represents a single column in the Kanban board
- **Responsibilities**:
  - Displays column title and task count
  - Handles drag-and-drop events for the column
  - Renders tasks within the column
  - Shows AddTaskForm for the To Do column
  - Displays empty state messages
- **Props**: `id` (column identifier), `title` (display name)
- **Dependencies**: Task, AddTaskForm components

#### `Task.tsx`

- **Purpose**: Individual task item with interaction capabilities
- **Responsibilities**:
  - Displays task title and metadata
  - Implements drag-and-drop functionality
  - Provides move and delete buttons
  - Handles task state visualization (dragging, hover states)
- **Props**: `task` (task object)
- **Dependencies**: TaskContext for state management

#### `AddTaskForm.tsx`

- **Purpose**: Form component for creating new tasks
- **Responsibilities**:
  - Provides expandable form interface
  - Handles task title input and validation
  - Submits new tasks to the context
  - Manages form state (expanded/collapsed)
- **Dependencies**: TaskContext for task creation

#### `Filter.tsx`

- **Purpose**: Filtering interface for task visibility
- **Responsibilities**:
  - Displays filter options (All, To Do, In Progress, Done)
  - Manages active filter state
  - Provides visual feedback for selected filter
- **Dependencies**: TaskContext for filter state

## 🏗 State Management

### TaskContext (`context/TaskContext.tsx`)

**Purpose**: Centralized state management using React Context API

**State Structure**:

```typescript
interface TaskState {
  tasks: Task[]; // All tasks in the system
  dragState: DragState; // Current drag operation state
  filterState: FilterState; // Active filter configuration
}
```

**Actions Supported**:

- `ADD_TASK`: Create a new task
- `DELETE_TASK`: Remove a task
- `MOVE_TASK`: Change task status/column
- `SET_DRAG_STATE`: Update drag operation state
- `SET_FILTER`: Change active filter
- `LOAD_TASKS`: Initialize tasks from localStorage

**Key Features**:

- Automatic localStorage persistence
- Type-safe action dispatching
- Derived state calculations (filtered tasks)
- Error boundary protection

## 📝 Type Definitions

### Core Types (`types/index.ts`)

```typescript
interface Task {
  id: string; // Unique identifier
  title: string; // Task description
  status: TaskStatus; // Current column
  createdAt: Date; // Creation timestamp
}

type TaskStatus = "todo" | "inprogress" | "done";

interface DragState {
  isDragging: boolean; // Drag operation active
  draggedTask: Task | null; // Currently dragged task
  draggedFromColumn: TaskStatus | null; // Source column
  dragOverColumn: TaskStatus | null; // Target column
}

interface FilterState {
  activeFilter: TaskStatus | "all"; // Current filter
}
```

## 🎨 Styling Architecture

### CSS Organization

- **Component-scoped CSS**: Each component has its own CSS file
- **BEM methodology**: Block-Element-Modifier naming convention
- **CSS Custom Properties**: For consistent theming
- **Responsive design**: Mobile-first approach with media queries

### Style Structure

```css
/* Component styles follow this pattern */
.component-name {
  /* Base styles */
}

.component-name__element {
  /* Element styles */
}

.component-name--modifier {
  /* Modifier styles */
}
```

## 🧪 Testing Structure

### Test Organization

- **Component tests**: Located in `__tests__` folders next to components
- **Integration tests**: Test component interactions
- **Context tests**: Verify state management logic
- **Utility tests**: Test helper functions

### Test Naming Convention

- `ComponentName.test.tsx` for component tests
- `functionName.test.ts` for utility tests
- Descriptive test names following "should do X when Y" pattern

## 🔧 Utility Functions

### `generateId.ts`

- **Purpose**: Generate unique identifiers for tasks
- **Implementation**: Combines timestamp and random string
- **Rationale**: Lightweight alternative to UUID library for Jest compatibility

## 📦 Build Configuration

### TypeScript Configuration (`tsconfig.json`)

- Strict type checking enabled
- Modern ES target (ES2020)
- React JSX support
- Path mapping for clean imports

### Package Dependencies

- **Runtime**: React, React-DOM
- **Development**: TypeScript, Testing Library, Jest
- **Build**: React Scripts (Create React App)

## 🚀 Deployment Structure

### Production Build

```
build/
├── static/
│   ├── css/           # Compiled CSS
│   ├── js/            # Compiled JavaScript
│   └── media/         # Static assets
├── index.html         # Entry HTML
└── manifest.json      # PWA manifest
```

## 🔄 Data Flow

1. **User Interaction** → Component Event Handler
2. **Event Handler** → Context Action Dispatch
3. **Action Dispatch** → Reducer State Update
4. **State Update** → Component Re-render
5. **State Change** → localStorage Persistence

## 📋 File Naming Conventions

- **Components**: PascalCase (e.g., `TaskBoard.tsx`)
- **Styles**: Match component name (e.g., `TaskBoard.css`)
- **Tests**: Component name + `.test.tsx`
- **Types**: camelCase interfaces, PascalCase types
- **Utilities**: camelCase functions and files

## 🎯 Design Principles

1. **Single Responsibility**: Each component has one clear purpose
2. **Composition over Inheritance**: Components are composed together
3. **Immutable State**: State updates create new objects
4. **Type Safety**: Full TypeScript coverage
5. **Testability**: Components are easily testable in isolation
6. **Accessibility**: Semantic HTML and ARIA attributes
7. **Performance**: Minimal re-renders and efficient updates

