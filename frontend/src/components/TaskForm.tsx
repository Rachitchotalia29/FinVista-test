import { FormEvent, useState } from 'react';
import type { TaskPayload } from '../types';

interface TaskFormProps {
  onSubmit: (payload: TaskPayload) => Promise<unknown>;
  disabled?: boolean;
}

const TaskForm = ({ onSubmit, disabled = false }: TaskFormProps) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setError('A title helps keep things organised.');
      return;
    }

    const payload: TaskPayload = {
      title: title.trim(),
      description: description.trim() ? description.trim() : undefined,
      dueDate: dueDate || undefined,
    };

    setError(null);

    try {
      await onSubmit(payload);
      setTitle('');
      setDescription('');
      setDueDate('');
    } catch (submitError) {
      if (submitError instanceof Error) {
        setError(submitError.message);
      } else {
        setError('Unable to save your task. Please try again.');
      }
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form__header">
        <h2>Create a task</h2>
        <p>Capture what matters and keep your priorities clear.</p>
      </div>

      <div className="form-field">
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          placeholder="Design landing page hero"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          disabled={disabled}
          required
        />
      </div>

      <div className="form-field">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          placeholder="Add a few details so everyone stays aligned."
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          disabled={disabled}
          rows={4}
        />
      </div>

      <div className="form-inline">
        <div className="form-field">
          <label htmlFor="dueDate">Due date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={(event) => setDueDate(event.target.value)}
            disabled={disabled}
          />
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <button className="button primary" type="submit" disabled={disabled}>
        {disabled ? 'Saving…' : 'Add task'}
      </button>
    </form>
  );
};

export default TaskForm;
