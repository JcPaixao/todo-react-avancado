import React from 'react';
import { TodoProvider } from './context/TodoContext';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';

function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="px-6 py-8">
              <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
                Minhas Tarefas
              </h1>
              
              <TodoForm />
              <TodoFilters />
              <TodoList />
              
            </div>
          </div>
        </div>
      </div>
    </TodoProvider>
  );
}

export default App;
