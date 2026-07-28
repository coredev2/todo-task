import { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import TaskCard from '../components/tasks/TaskCard';
import TaskFiltersBar from '../components/tasks/TaskFilters';
import TaskForm from '../components/tasks/TaskForm';
import Spinner from '../components/common/Spinner';
import EmptyState from '../components/common/EmptyState';
import Button from '../components/common/Button';
import { useTasks, useCreateTask, useUpdateTask, useDeleteTask } from '../hooks/useTasks';
import type { Task, TaskFilters, TaskFormData } from '../types/task.types';

const DashboardPage = () => {
  const [filters, setFilters] = useState<TaskFilters>({ page: 1, limit: 12 });
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const { data, isLoading, isError } = useTasks(filters);
  const createMutation = useCreateTask();
  const updateMutation = useUpdateTask();
  const deleteMutation = useDeleteTask();

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const openEdit = (task: Task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleSubmit = (formData: TaskFormData) => {
    if (editingTask) {
      updateMutation.mutate(
        { id: editingTask._id, payload: formData },
        { onSuccess: () => setFormOpen(false) }
      );
    } else {
      createMutation.mutate(formData, { onSuccess: () => setFormOpen(false) });
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this task? This cannot be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-1">
              Manifest / Active Tasks
            </p>
            <h1 className="font-display text-2xl font-semibold">Your tasks</h1>
          </div>
          <Button onClick={openCreate}>+ New task</Button>
        </div>

        <TaskFiltersBar filters={filters} onChange={setFilters} />

        {isLoading && <Spinner />}

        {isError && (
          <div className="px-4 py-3 bg-priority-high/10 border-l-2 border-priority-high font-mono text-sm text-priority-high">
            Couldn't load tasks. Try refreshing the page.
          </div>
        )}

        {!isLoading && !isError && data?.tasks.length === 0 && (
          <EmptyState
            title="No tasks yet"
            description="Create your first task to get started."
          />
        )}

        {!isLoading && data && data.tasks.length > 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.tasks.map((task) => (
                <TaskCard key={task._id} task={task} onEdit={openEdit} onDelete={handleDelete} />
              ))}
            </div>

            {data.pagination.totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 mt-8">
                <button
                  disabled={filters.page === 1}
                  onClick={() => setFilters({ ...filters, page: (filters.page || 1) - 1 })}
                  className="font-mono text-xs uppercase text-ink-muted disabled:opacity-30 hover:text-accent"
                >
                  ← Prev
                </button>
                <span className="font-mono text-xs text-ink-muted">
                  Page {data.pagination.page} of {data.pagination.totalPages}
                </span>
                <button
                  disabled={filters.page === data.pagination.totalPages}
                  onClick={() => setFilters({ ...filters, page: (filters.page || 1) + 1 })}
                  className="font-mono text-xs uppercase text-ink-muted disabled:opacity-30 hover:text-accent"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}
      </main>

      {formOpen && (
        <TaskForm
          initialTask={editingTask}
          onSubmit={handleSubmit}
          onCancel={() => setFormOpen(false)}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      )}
    </div>
  );
};

export default DashboardPage;