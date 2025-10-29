import { ChangeEvent, useMemo } from 'react';
import { formatDate } from '../utils/date';
import { STATUS_LABELS, TASK_STATUSES, type Task, type TaskStatus } from '../types';

interface TaskCardProps {
  task: Task;
  disabled?: boolean;
  onStatusChange: (id: string, status: TaskStatus) => Promise<unknown>;
  onDelete: (id: string) => Promise<unknown>;
}

const TaskCard = ({ task, disabled = false, onStatusChange, onDelete }: TaskCardProps) => {
  const statusAccent = useMemo(() => {
    switch (task.status) {
      case 'completed':
        return 'status-badge--success';
      case 'in-progress':
        return 'status-badge--progress';
      default:
        return 'status-badge--pending';
    }
  }, [task.status]);

  const handleStatusChange = async (event: ChangeEvent<HTMLSelectElement>) => {
    const nextStatus = event.target.value as TaskStatus;

    if (nextStatus === task.status) {
      return;
    }

    try {
      await onStatusChange(task._id, nextStatus);
    } catch (error) {
      // reset selection if the update fails
      event.target.value = task.status;
    }
  };

  const handleDelete = async () => {
    try {
      await onDelete(task._id);
    } catch (error) {
      // ignore, error message is surfaced globally
    }
  };

  return (
    <article className="task-card">
      <header className="task-card__header">
        <div>
          <span className={`status-badge ${statusAccent}`}>{STATUS_LABELS[task.status]}</span>
          <h3>{task.title}</h3>
        </div>
        <button
          type="button"
          className="icon-button"
          onClick={handleDelete}
          disabled={disabled}
          aria-label={`Delete ${task.title}`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M9 3h6a1 1 0 0 1 1 1v1h4v2h-1v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7H4V5h4V4a1 1 0 0 1 1-1Zm7 4H8v12h8V7Zm-5 2v8h2V9h-2Z"
              fill="currentColor"
            />
          </svg>
        </button>
      </header>

      <p className="task-card__description">
        {task.description ? task.description : 'No description added yet.'}
      </p>

      <footer className="task-card__footer">
        <div>
          <span className="task-card__label">Due</span>
          <span className="task-card__value">{formatDate(task.dueDate)}</span>
        </div>

        <div className="task-card__actions">
          <label htmlFor={`status-${task._id}`}>Status</label>
          <div className="select-wrapper">
            <select
              id={`status-${task._id}`}
              value={task.status}
              onChange={handleStatusChange}
              disabled={disabled}
            >
              {TASK_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {STATUS_LABELS[status]}
                </option>
              ))}
            </select>
          </div>
        </div>
      </footer>
    </article>
  );
};

export default TaskCard;
