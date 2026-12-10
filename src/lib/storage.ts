import type { Todo } from '../types';

const STORAGE_KEY = 'todos';

function isTodo(value: unknown): value is Todo {
  if (typeof value !== 'object' || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === 'string' &&
    typeof v.text === 'string' &&
    typeof v.done === 'boolean'
  );
}

// Читаем список из localStorage. Что бы ни пошло не так
// (нет данных, битый JSON, не массив, доступ закрыт) — возвращаем пустой список.
export function loadTodos(): Todo[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];
    const data: unknown = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(isTodo);
  } catch {
    return [];
  }
}

// Записываем список. Если запись не удалась (например, хранилище переполнено
// или отключено), приложение продолжает работать, просто без сохранения.
export function saveTodos(todos: Todo[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // намеренно ничего не делаем
  }
}
