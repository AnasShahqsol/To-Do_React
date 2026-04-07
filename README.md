# Todo App - Modern & Responsive

A beautiful, modern Todo application built with React that features a clean UI, smooth animations, and full responsive design.

## Features

- **Modern UI Design**: Clean, gradient-based design with smooth animations
- **Full Responsive**: Works perfectly on desktop, tablet, and mobile devices
- **Local Storage**: Todos are automatically saved and persist between sessions
- **CRUD Operations**: Add, edit, delete, and toggle todos
- **Filtering**: Filter todos by All, Active, or Completed
- **Real-time Statistics**: See active and completed todo counts
- **Dark Mode Support**: Automatically adapts to system dark mode preferences
- **Keyboard Shortcuts**: 
  - Enter to add todo or save edits
  - Escape to cancel editing
  - Double-click to edit todos

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Build for Production

```bash
npm run build
```

## Project Structure

```
todo/
src/
  components/
    AddTodo.js      # Todo input form with validation
    TodoApp.js      # Main application component
    TodoItem.js     # Individual todo item component
    TodoFilters.js  # Filter buttons component
  styles.css       # Complete responsive styling
  index.js         # React app entry point
index.html         # HTML template
package.json       # Dependencies and scripts
webpack.config.js  # Webpack configuration
```

## Usage

1. **Add Todos**: Type in the input field and press Enter or click the + button
2. **Edit Todos**: Double-click on any todo text to edit it inline
3. **Complete Todos**: Click the checkbox to mark todos as complete
4. **Delete Todos**: Click the delete (trash) icon
5. **Filter Todos**: Use the filter buttons to show All, Active, or Completed todos
6. **Clear Completed**: Click "Clear Completed" to remove all completed todos

## Technologies Used

- **React 18**: Modern React with hooks
- **Webpack**: Module bundler and development server
- **CSS3**: Modern CSS with gradients, animations, and responsive design
- **LocalStorage**: Browser storage for data persistence
- **Inter Font**: Clean, modern typography from Google Fonts

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Responsive Breakpoints

- Desktop: 641px and above
- Tablet: 481px - 640px
- Mobile: 480px and below

Enjoy using your modern Todo app!
