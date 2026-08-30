import React from 'react';
import { useTodo } from '../context/TodoContext';
import TodoItem from './TodoItem';

function TodoList() {
  const { todos, toggleTodo, removeTodo } = useTodo();

  if (todos.length === 0) {
    return (
      <div className="text-center text-gray-500 py-6">
        Nenhuma tarefa encontrada.
      </div>
    );
  }

  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          toggleTodo={toggleTodo}
          removeTodo={removeTodo}
        />
      ))}
    </ul>
  );
}

export default TodoList;
