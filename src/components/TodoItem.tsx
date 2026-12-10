import { useEffect, useRef, useState } from 'react';
import type { Todo } from '../types';

// Должно совпадать с длительностью анимации .todo--leaving в index.css.
const LEAVE_MS = 260;

interface TodoItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, index, onToggle, onDelete }: TodoItemProps) {
  const number = String(index + 1).padStart(2, '0');

  // «Уходящая» задача: ещё в списке, но уже проигрывает глитч.
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  // Если компонент убрали раньше, чем сработал таймер, таймер отменяем.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  function handleDelete() {
    if (leaving) return; // повторный клик во время анимации игнорируем

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    // Кто просил меньше анимаций — удаляем сразу, без глитча.
    if (reduceMotion) {
      onDelete(todo.id);
      return;
    }

    setLeaving(true);
    timer.current = window.setTimeout(() => onDelete(todo.id), LEAVE_MS);
  }

  const className = [
    'todo',
    todo.done && 'todo--done',
    leaving && 'todo--leaving',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={className}>
      <button
        type="button"
        className="todo__toggle"
        aria-label={
          todo.done
            ? `Mark as not done: ${todo.text}`
            : `Mark as done: ${todo.text}`
        }
        onClick={() => onToggle(todo.id)}
      >
        <span className="todo__number" aria-hidden="true">
          {number}.
        </span>
        <span className="todo__text">{todo.text}</span>
      </button>
      <button
        type="button"
        className="todo__delete"
        aria-label={`Delete task: ${todo.text}`}
        onClick={handleDelete}
      >
        ×
      </button>
    </li>
  );
}
