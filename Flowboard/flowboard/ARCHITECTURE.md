# Architecture Documentation

This document outlines the architectural decisions, patterns, and design choices made in the FlowBoard application.

## 🏗 Architectural Overview

FlowBoard follows a **Component-Based Architecture** with **Unidirectional Data Flow**, leveraging React's Context API for state management and native browser APIs for drag-and-drop functionality.

### Key Architectural Principles

1. **Separation of Concerns**: Clear boundaries between UI, state, and business logic
2. **Single Source of Truth**: Centralized state management via Context API
3. **Immutable State**: All state updates create new objects
4. **Type Safety**: Full TypeScript implementation for compile-time safety
5. **Testability**: Components designed for easy unit and integration testing
6. **Accessibility**: Semantic HTML and keyboard navigation support

## 🎯 Chosen Architectural Pattern

### Context API + Reducer Pattern

**Decision**: Use React Context API with useReducer for state management

**Rationale**:

- ✅ **Simplicity**: No external dependencies required
- ✅ **Performance**: Efficient for medium-scale applications
- ✅ **Type Safety**: Excellent TypeScript integration
- ✅ **Testing**: Easy to mock and test
- ✅ **Bundle Size**: No additional libraries needed
- ✅ **Learning Curve**: Standard React patterns

**Alternatives Considered**:

| Option               | Pros                                         | Cons                                 | Decision                   |
| -------------------- | -------------------------------------------- | ------------------------------------ | -------------------------- |
| **Redux**            | Mature ecosystem, DevTools, Middleware       | Boilerplate overhead, Learning curve | ❌ Overkill for this scope |
| **Zustand**          | Minimal boilerplate, Good TypeScript support | External dependency                  | ❌ Adds complexity         |
| **useState + Props** | Simple, Direct                               | Prop drilling, Hard to scale         | ❌ Not maintainable        |
| **Context API**      | Built-in, Type-safe, Testable                | Performance considerations           | ✅ **Selected**            |

### State Structure

```typescript
interface TaskState {
  tasks: Task[]; // Primary data
  dragState: DragState; // UI interaction state
  filterState: FilterState; // View configuration
}
```

**Design Decisions**:

- **Flat task array**: Simple to query and update
- **Separate UI state**: Drag state isolated from business data
- **Derived state**: Filtered tasks computed on-demand
- **Immutable updates**: Reducer ensures state immutability

## 🎨 Component Hierarchy

```
App
└── TaskProvider (Context)
    └── Board
        ├── Filter
        └── Column (×3)
            ├── AddTaskForm (To Do only)
            └── Task (×N)
```

### Component Design Principles

#### 1. **Single Responsibility Principle**

Each component has one clear purpose:

- `Board`: Layout and coordination
- `Column`: Column-specific logic and rendering
- `Task`: Individual task behavior
- `Filter`: Filtering interface
- `AddTaskForm`: Task creation

#### 2. **Composition over Inheritance**

Components are composed together rather than extended:

```tsx
// Good: Composition
<Board>
  <Filter />
  <Column><Task /></Column>
</Board>

// Avoided: Inheritance
class ExtendedBoard extends Board { ... }
```

#### 3. **Props Interface Design**

```typescript
// Minimal, focused props
interface TaskProps {
  task: Task; // Single responsibility
}

interface ColumnProps {
  id: TaskStatus;
  title: string;
}
```

## 🖱 Drag-and-Drop Implementation

### Native Browser Events Approach

**Decision**: Implement drag-and-drop using native mouse events

**Implementation Strategy**:

```typescript
// Mouse-based drag-and-drop
handleMouseDown → addEventListener('mousemove') → handleMouseUp
```

**Rationale**:

- ✅ **No Dependencies**: Meets assignment requirements
- ✅ **Full Control**: Complete customization of behavior
- ✅ **Performance**: Direct browser API usage
- ✅ **Mobile Support**: Can be extended with touch events
- ✅ **Accessibility**: Can add keyboard navigation

**Alternatives Considered**:

| Approach           | Pros                          | Cons                                 | Decision                 |
| ------------------ | ----------------------------- | ------------------------------------ | ------------------------ |
| **HTML5 Drag API** | Native browser support        | Limited customization, Mobile issues | ❌ UX limitations        |
| **react-dnd**      | Feature-rich, Battle-tested   | External dependency, Prohibited      | ❌ Assignment constraint |
| **Mouse Events**   | Full control, No dependencies | More implementation work             | ✅ **Selected**          |
| **Touch Events**   | Mobile-first                  | Complex gesture handling             | 🔄 Future enhancement    |

### Drag State Management

```typescript
interface DragState {
  isDragging: boolean; // Visual feedback
  draggedTask: Task | null; // What's being dragged
  draggedFromColumn: TaskStatus | null; // Source
  dragOverColumn: TaskStatus | null; // Target
}
```

**Key Features**:

- **Visual Feedback**: Immediate UI response during drag
- **Drop Validation**: Prevent invalid drops
- **State Cleanup**: Proper cleanup on drag end
- **Accessibility**: Button-based alternative for keyboard users

## 💾 Data Persistence Strategy

### localStorage Implementation

**Decision**: Use localStorage for client-side persistence

**Implementation**:

```typescript
// Automatic persistence on state changes
useEffect(() => {
  localStorage.setItem("flowboard-tasks", JSON.stringify(tasks));
}, [tasks]);

// Automatic loading on app start
useEffect(() => {
  const saved = localStorage.getItem("flowboard-tasks");
  if (saved) loadTasks(JSON.parse(saved));
}, []);
```

**Rationale**:

- ✅ **Assignment Requirement**: No API integration needed
- ✅ **Immediate Persistence**: No network latency
- ✅ **Offline Support**: Works without internet
- ✅ **Simple Implementation**: Straightforward API
- ✅ **Browser Support**: Universal availability

**Data Serialization Strategy**:

- **JSON Serialization**: Built-in browser support
- **Date Handling**: Convert Date objects to/from ISO strings
- **Error Handling**: Graceful fallback for corrupted data
- **Type Safety**: Validate loaded data structure

## 🎨 Styling Architecture

### CSS-in-Files Approach

**Decision**: Use separate CSS files with BEM methodology

**Structure**:

```
Component.tsx + Component.css
```

**Rationale**:

- ✅ **Separation of Concerns**: Styles separate from logic
- ✅ **Cacheable**: CSS files can be cached independently
- ✅ **Familiar**: Standard CSS syntax
- ✅ **Tooling**: Full CSS tooling support
- ✅ **Performance**: No runtime style generation

**BEM Methodology**:

```css
/* Block */
.task {
}

/* Element */
.task__title {
}
.task__actions {
}

/* Modifier */
.task--dragging {
}
.task--completed {
}
```

**Alternatives Considered**:

| Approach              | Pros                          | Cons                           | Decision                 |
| --------------------- | ----------------------------- | ------------------------------ | ------------------------ |
| **Styled Components** | Dynamic styles, Theme support | Runtime overhead, Bundle size  | ❌ Complexity            |
| **CSS Modules**       | Scoped styles, Type safety    | Build configuration            | ❌ Setup overhead        |
| **Inline Styles**     | Component co-location         | No pseudo-classes, Performance | ❌ Limited features      |
| **Separate CSS**      | Simple, Cacheable, Familiar   | Global scope issues            | ✅ **Selected** with BEM |

### Responsive Design Strategy

**Mobile-First Approach**:

```css
/* Base: Mobile styles */
.board__columns {
  grid-template-columns: 1fr;
}

/* Desktop enhancement */
@media (min-width: 768px) {
  .board__columns {
    grid-template-columns: 1fr 1fr 1fr;
  }
}
```

## 🧪 Testing Architecture

### Testing Strategy

**Approach**: Component-focused unit tests with integration scenarios

**Test Structure**:

```
src/
├── components/__tests__/
├── context/__tests__/
└── utils/__tests__/
```

**Testing Principles**:

1. **Test Behavior, Not Implementation**: Focus on user interactions
2. **Isolation**: Each component tested independently
3. **Integration**: Key user flows tested end-to-end
4. **Accessibility**: Screen reader and keyboard navigation tests
5. **Edge Cases**: Error states and boundary conditions

**Tools Chosen**:

- **Jest**: Test runner and assertion library
- **React Testing Library**: Component testing utilities
- **@testing-library/jest-dom**: Extended matchers

**Rationale**:

- ✅ **User-Centric**: Tests mirror user behavior
- ✅ **Maintainable**: Tests survive refactoring
- ✅ **Fast**: Quick feedback loop
- ✅ **Comprehensive**: High confidence in changes

## 🔄 Data Flow Architecture

### Unidirectional Data Flow

```
User Action → Event Handler → Context Dispatch → Reducer → State Update → UI Re-render
     ↑                                                                          ↓
localStorage ←─────────────────── Side Effect ←─────────────────────────────────┘
```

**Key Principles**:

1. **Single Direction**: Data flows down, events flow up
2. **Predictable Updates**: All changes go through reducer
3. **Side Effects**: Handled in useEffect hooks
4. **Immutable State**: New state objects on every update

### Event Handling Pattern

```typescript
// Component level
const handleTaskMove = (taskId: string, newStatus: TaskStatus) => {
  moveTask(taskId, newStatus); // Context action
};

// Context level
const moveTask = (taskId: string, newStatus: TaskStatus) => {
  dispatch({ type: 'MOVE_TASK', payload: { taskId, newStatus } });
};

// Reducer level
case 'MOVE_TASK':
  return {
    ...state,
    tasks: state.tasks.map(task =>
      task.id === action.payload.taskId
        ? { ...task, status: action.payload.newStatus }
        : task
    ),
  };
```

## 🚀 Performance Considerations

### Optimization Strategies

1. **Minimal Re-renders**:

   - Context split by concern (tasks vs. UI state)
   - Memoization where appropriate
   - Efficient dependency arrays

2. **Efficient Updates**:

   - Immutable state updates
   - Array methods for filtering/mapping
   - Avoid deep object nesting

3. **Bundle Optimization**:

   - Tree shaking enabled
   - No unnecessary dependencies
   - Code splitting ready

4. **Runtime Performance**:
   - Event delegation for drag events
   - Debounced localStorage writes
   - Efficient DOM queries

## 🔮 Scalability Considerations

### Current Architecture Supports

1. **Feature Addition**: New task properties, additional columns
2. **UI Enhancements**: Themes, animations, layouts
3. **Data Sources**: Easy to swap localStorage for API
4. **Testing**: Comprehensive test coverage for safe refactoring

### Future Architecture Evolution

1. **State Management**: Can migrate to Redux/Zustand if needed
2. **Persistence**: Can add API layer without major changes
3. **Real-time**: WebSocket integration possible
4. **Mobile**: React Native code reuse potential

## 📋 Design Trade-offs Summary

| Decision         | Benefit             | Cost                 | Mitigation               |
| ---------------- | ------------------- | -------------------- | ------------------------ |
| Context API      | Simplicity, No deps | Performance at scale | Split contexts if needed |
| Native Drag-Drop | Full control        | More code            | Comprehensive testing    |
| localStorage     | Offline support     | Browser limits       | Error handling           |
| Separate CSS     | Cacheability        | Global scope         | BEM methodology          |
| TypeScript       | Type safety         | Learning curve       | Good documentation       |

## 🎯 Success Metrics

The architecture successfully delivers:

- ✅ **Maintainability**: Clear separation of concerns
- ✅ **Testability**: 100% test coverage achievable
- ✅ **Performance**: Fast initial load and interactions
- ✅ **Accessibility**: Keyboard and screen reader support
- ✅ **Extensibility**: Easy to add new features
- ✅ **Type Safety**: Compile-time error prevention
- ✅ **User Experience**: Smooth, responsive interactions

