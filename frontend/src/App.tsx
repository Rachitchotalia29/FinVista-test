import { useMemo } from 'react';
import TaskCard from './components/TaskCard';
import TaskForm from './components/TaskForm';
import { useTasks } from './hooks/useTasks';
import { STATUS_LABELS, TASK_STATUSES, type TaskPayload, type TaskStatus } from './types';

const App = () => {
  const { tasks, loading, error, mutating, createTask, updateTask, deleteTask } = useTasks();

  const stats = useMemo(() => {
    const base = {
      total: tasks.length,
      pending: 0,
      progress: 0,
      completed: 0,
    };

    return tasks.reduce((accumulator, task) => {
      if (task.status === 'pending') accumulator.pending += 1;
      if (task.status === 'in-progress') accumulator.progress += 1;
      if (task.status === 'completed') accumulator.completed += 1;
      return accumulator;
    }, base);
  }, [tasks]);

  const columns = useMemo(
    () =>
      TASK_STATUSES.map((status) => ({
        status,
        label: STATUS_LABELS[status],
        items: tasks.filter((task) => task.status === status),
      })),
    [tasks]
  );

  const handleCreate = (payload: TaskPayload) => createTask(payload);

  const handleStatusChange = (id: string, status: TaskStatus) => updateTask(id, { status });

  const handleDelete = (id: string) => deleteTask(id);

  const isBoardEmpty = columns.every((column) => column.items.length === 0);

  return (
    <div className="page">
      <div className="page__inner">
        <header className="hero-card">
          <div className="hero-card__content">
            <span className="brand-pill">TaskFlow</span>
            <h1>Stay ahead with a calm, modern task manager.</h1>
            <p>
              Create clarity, set due dates, and keep work moving forward with a crisp, minimal
              interface.
            </p>
          </div>

          <div className="hero-card__stats">
            <div className="stat">
              <span className="stat__value">{stats.total}</span>
              <span className="stat__label">Total</span>
            </div>
            <div className="stat">
              <span className="stat__value">{stats.pending}</span>
              <span className="stat__label">Pending</span>
            </div>
            <div className="stat">
              <span className="stat__value">{stats.progress}</span>
              <span className="stat__label">In Progress</span>
            </div>
            <div className="stat">
              <span className="stat__value">{stats.completed}</span>
              <span className="stat__label">Completed</span>
            </div>
          </div>
        </header>

        <main className="content-grid">
          <section className="content-grid__form">
            <TaskForm onSubmit={handleCreate} disabled={mutating} />
          </section>

          <section className="content-grid__board">
            <div className="board-header">
              <div>
                <h2>Plan and track</h2>
                <p>Drag-free columns keep focus on clarity and flow.</p>
              </div>
            </div>

            {error && <div className="alert alert--error">{error}</div>}

            {loading && isBoardEmpty ? (
              <div className="board-loading">
                <div className="loader" aria-hidden="true" />
                <p>Loading your tasks…</p>
              </div>
            ) : (
              <div className={`task-board ${mutating ? 'task-board--mutating' : ''}`}>
                {columns.map((column) => (
                  <div className="task-column" key={column.status}>
                    <div className="task-column__header">
                      <span>{column.label}</span>
                      <span className="pill">{column.items.length}</span>
                    </div>

                    <div className="task-column__body">
                      {column.items.length === 0 ? (
                        <div className="empty-state">
                          <p>
                            {column.status === 'pending' && 'New ideas land here first.'}
                            {column.status === 'in-progress' && 'Nothing in motion yet. Ready when you are.'}
                            {column.status === 'completed' && 'Celebrate wins as you ship them.'}
                          </p>
                        </div>
                      ) : (
                        column.items.map((task) => (
                          <TaskCard
                            key={task._id}
                            task={task}
                            disabled={mutating}
                            onStatusChange={handleStatusChange}
                            onDelete={handleDelete}
                          />
                        ))
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {!loading && isBoardEmpty && !error && (
              <div className="empty-board-callout">
                <h3>Welcome aboard 👋</h3>
                <p>Create your first task to see it appear in the board instantly.</p>
              </div>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default App;
