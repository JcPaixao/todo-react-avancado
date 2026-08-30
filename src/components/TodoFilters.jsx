import React from 'react';
import { useTodo } from '../context/TodoContext';

function TodoFilters() {
  const { filter, setFilter, allTodosCount } = useTodo();

  if (allTodosCount === 0) return null;

  const filters = [
    { id: 'all', label: 'Todas' },
    { id: 'active', label: 'Pendentes' },
    { id: 'completed', label: 'Concluídas' },
  ];

  return (
    <div className="flex justify-center gap-2 mb-6">
      {filters.map((f) => (
        <button
          key={f.id}
          onClick={() => setFilter(f.id)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
            filter === f.id
              ? 'bg-blue-100 text-blue-700'
              : 'bg-white text-gray-600 hover:bg-gray-100'
          }`}
        >
          {f.label}
        </button>
      ))}
    </div>
  );
}

export default React.memo(TodoFilters);
