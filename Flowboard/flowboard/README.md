# FlowBoard

A lightweight Kanban board application built with React and TypeScript, featuring native drag-and-drop functionality and localStorage persistence.

## 🚀 Features

- **Three-Column Layout**: To Do, In Progress, and Done columns
- **Task Management**: Add, delete, and move tasks between columns
- **Native Drag & Drop**: Implemented using browser events (no external libraries)
- **Button-Based Movement**: Alternative to drag-and-drop for accessibility
- **Local Persistence**: Tasks are automatically saved to localStorage
- **Filtering**: Optional filtering to show tasks by status
- **Responsive Design**: Works on desktop and mobile devices
- **Modern UI**: Clean, professional interface with smooth animations

## 🛠 Technology Stack

- **React 18** with TypeScript
- **Context API** for state management
- **CSS3** with modern features (Grid, Flexbox, CSS Variables)
- **Jest & React Testing Library** for testing
- **Native Browser APIs** for drag-and-drop functionality

## 📋 Requirements Met

✅ Three fixed columns (To Do, In Progress, Done)  
✅ Add tasks to To Do column  
✅ Move tasks between columns (drag-drop + buttons)  
✅ Delete tasks from any column  
✅ Native drag-and-drop implementation  
✅ localStorage persistence  
✅ Optional filtering functionality  
✅ Comprehensive unit tests  
✅ TypeScript implementation  
✅ Responsive design

## 🏃‍♂️ Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd flowboard
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

4. Open your browser and navigate to `http://localhost:3000`

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

## 🎮 Usage

### Adding Tasks

1. Click the "+ Add a task" button in the To Do column
2. Enter your task title
3. Press "Add Task" or hit Enter to save

### Moving Tasks

**Drag & Drop:**

1. Click and hold on any task
2. Drag it to the desired column
3. Release to drop

**Button Navigation:**

1. Hover over any task to reveal action buttons
2. Use ← and → buttons to move tasks between columns
3. Use × button to delete tasks

### Filtering Tasks

1. Use the filter buttons at the top of the board
2. Select "All Tasks", "To Do", "In Progress", or "Done"
3. Only tasks matching the filter will be displayed

## 🧪 Testing

Run the complete test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

Generate coverage report:

```bash
npm test -- --coverage --watchAll=false
```

### Test Coverage

- **Components**: Task, Column, Board, AddTaskForm, Filter
- **Context**: TaskContext with all CRUD operations
- **Integration**: Full app rendering and interaction tests
- **Edge Cases**: Error handling, empty states, validation

## 🏗 Architecture

The application follows a component-based architecture with:

- **Context API** for centralized state management
- **Custom hooks** for accessing context
- **TypeScript interfaces** for type safety
- **CSS Modules** for component-scoped styling
- **Native drag-and-drop** implementation

See [ARCHITECTURE.md](./ARCHITECTURE.md) for detailed architectural decisions.

## 📁 Project Structure

See [PROJECT_STRUCTURE.md](./PROJECT_STRUCTURE.md) for detailed folder organization.

## 🤖 AI Development Journey

This project was developed with AI assistance. See [CHAT_HISTORY.md](./CHAT_HISTORY.md) for the complete development conversation and decision-making process.

## 🧪 Testing Strategy

See [TEST_STRATEGY.md](./TEST_STRATEGY.md) for comprehensive testing approach and coverage details.

## 🚀 Production Build

To create a production build:

```bash
npm run build
```

The build folder will contain optimized static files ready for deployment.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🎯 Future Enhancements

- Task due dates and priorities
- Multiple boards support
- Real-time collaboration
- Task categories and labels
- Advanced filtering and search
- Keyboard shortcuts
- Dark mode theme
- Export/import functionality
