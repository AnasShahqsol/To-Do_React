import React, { useState, useEffect } from 'react';
import AddTodo from './AddTodo';
import TodoItem from './TodoItem';
import TodoFilters from './TodoFilters';

const TodoApp = () => {
  const [todos, setTodos] = useState([]);
  const [filter, setFilter] = useState('all');

  // Load todos from localStorage on component mount
  useEffect(() => {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
      setTodos(JSON.parse(savedTodos));
    }
  }, []);

  // Save todos to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text) => {
    const newTodo = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTodos([newTodo, ...todos]);
  };

  const toggleTodo = (id) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  const editTodo = (id, newText) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, text: newText.trim() } : todo
    ));
  };

  const clearCompleted = () => {
    setTodos(todos.filter(todo => !todo.completed));
  };

  const filteredTodos = todos.filter(todo => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const activeTodoCount = todos.filter(todo => !todo.completed).length;
  const completedTodoCount = todos.filter(todo => todo.completed).length;

  return (
    <div className="todo-app">
      <div className="todo-container">
        <header className="todo-header">
          <h1 className="todo-title">Todo App</h1>
          <p className="todo-subtitle">Organize your day, achieve your goals</p>
        </header>

        <AddTodo onAddTodo={addTodo} />

        {todos.length > 0 && (
          <>
            <div className="todo-list">
              {filteredTodos.map(todo => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))}
            </div>

            <div className="todo-footer">
              <div className="todo-stats">
                <span className="stat-item">
                  <span className="stat-number">{activeTodoCount}</span>
                  <span className="stat-label">active</span>
                </span>
                <span className="stat-item">
                  <span className="stat-number">{completedTodoCount}</span>
                  <span className="stat-label">completed</span>
                </span>
              </div>

              <TodoFilters
                currentFilter={filter}
                onFilterChange={setFilter}
                totalCount={todos.length}
                activeCount={activeTodoCount}
                completedCount={completedTodoCount}
              />

              {completedTodoCount > 0 && (
                <button
                  className="clear-completed-btn"
                  onClick={clearCompleted}
                >
                  Clear Completed
                </button>
              )}
            </div>
          </>
        )}

        {todos.length === 0 && (
          <div className="empty-state">
            <div className="empty-icon">  
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 11l3 3L22 4"></path>
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"></path>
              </svg>
            </div>
            <h3 className="empty-title">No todos yet</h3>
            <p className="empty-description">Add your first todo to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoApp;
