import { useState, type FormEvent } from 'react';

const MAX_LENGTH = 200;

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export function TodoInput({ onAdd }: TodoInputProps) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = value.trim();

    if (text === '') {
      setError('Write a task first.');
      return;
    }

    onAdd(text);
    setValue('');
    setError('');
  }

  return (
    <form className="add" onSubmit={handleSubmit} noValidate>
      <div className="add__row">
        <input
          className="add__input"
          type="text"
          value={value}
          maxLength={MAX_LENGTH}
          placeholder="Write a task"
          aria-label="New task"
          aria-invalid={error !== ''}
          aria-describedby={error ? 'todo-error' : undefined}
          onChange={(event) => {
            setValue(event.target.value);
            if (error) setError('');
          }}
        />
        <button className="add__button" type="submit" aria-label="Add task">
          ADD
        </button>
      </div>
      <div className="add__feedback">
        {error && (
          <p id="todo-error" className="error" role="alert">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
