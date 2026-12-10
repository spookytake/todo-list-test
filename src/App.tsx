import { useEffect, useState } from 'react';
import { Header } from './components/Header';
import { TodoInput } from './components/TodoInput';
import { TodoItem } from './components/TodoItem';
import { loadTodos, saveTodos } from './lib/storage';
import type { Todo } from './types';

function makeId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

export default function App() {
  // Функция loadTodos передана без вызова: React вызовет её один раз при первом рендере.
  const [todos, setTodos] = useState<Todo[]>(loadTodos);

  // Каждый раз, когда список изменился, записываем его в localStorage.
  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  function addTodo(text: string) {
    setTodos((prev) => [...prev, { id: makeId(), text, done: false }]);
  }

  function toggleTodo(id: string) {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo,
      ),
    );
  }

  function deleteTodo(id: string) {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  }

  const remaining = todos.filter((todo) => !todo.done).length;

  return (
    <main className="app">
      <Header />
      <TodoInput onAdd={addTodo} />

      <p className="status" aria-live="polite">
        REMAINING: {String(remaining).padStart(2, '0')}
      </p>

      {todos.length === 0 ? (
        <div className="empty">
          <p className="empty__title">NO TASKS REMAIN.</p>
          <p className="empty__text">Add a task above.</p>
          <p className="empty__jp" aria-hidden="true">
            残された課題
          </p>
        </div>
      ) : (
        <ul className="list">
          {todos.map((todo, index) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              index={index}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
    </main>
  );
}
