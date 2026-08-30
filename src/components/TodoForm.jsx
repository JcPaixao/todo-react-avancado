import React, { useState, useCallback } from 'react';
import { useTodo } from '../context/TodoContext';

function TodoForm() {
  const [text, setText] = useState('');
  const { addTodo } = useTodo();

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTodo(text);
    setText('');
  }, [text, addTodo]);

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Adicione uma nova tarefa..."
        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        Adicionar
      </button>
    </form>
  );
}

// React.memo used to prevent unnecessary re-renders of the form
export default React.memo(TodoForm);
