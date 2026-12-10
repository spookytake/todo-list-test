import type { Todo } from '../types';

interface TodoItemProps {
  todo: Todo;
  index: number;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TodoItem({ todo, index, onToggle, onDelete }: TodoItemProps) {
  const number = String(index + 1).padStart(2, '0');

  return (
    <li className={todo.done ? 'todo todo--done' : 'todo'}>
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
        onClick={() => onDelete(todo.id)}
      >
        ×
      </button>
    </li>
  );
}
