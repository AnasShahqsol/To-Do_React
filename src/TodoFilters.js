import React from 'react';

const TodoFilters = ({ currentFilter, onFilterChange, totalCount, activeCount, completedCount }) => {
  const filters = [
    { value: 'all', label: 'All', count: totalCount },
    { value: 'active', label: 'Active', count: activeCount },
    { value: 'completed', label: 'Completed', count: completedCount }
  ];

  return (
    <div className="todo-filters">
      <div className="filter-buttons">
        {filters.map(filter => (
          <button
            key={filter.value}
            className={`filter-btn ${currentFilter === filter.value ? 'active' : ''}`}
            onClick={() => onFilterChange(filter.value)}
            aria-label={`Show ${filter.label} todos`}
            aria-pressed={currentFilter === filter.value}
          >
            <span className="filter-label">{filter.label}</span>
            <span className="filter-count">{filter.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TodoFilters;
