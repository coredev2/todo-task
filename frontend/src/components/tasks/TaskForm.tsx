import { useState, type FormEvent, useEffect } from 'react';
import type { Task, TaskFormData } from '../../types/task.types';
import Input from '../common/Input';
import Button from '../common/Button';

interface TaskFormProps {
  initialTask?: Task | null;
  onSubmit: (data: TaskFormData) => void;
  onCancel: () => void;
  isLoading: boolean;
}

const emptyForm: TaskFormData = {
  title: '',
  description: '',
  status: 'To Do',
  priority: 'Medium',
  dueDate: '',
};

const TaskForm = ({ initialTask, onSubmit, onCancel, isLoading }: TaskFormProps) => {
  const [form, setForm] = useState<TaskFormData>(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialTask) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        title: initialTask.title,
        description: initialTask.description,
        status: initialTask.status,
        priority: initialTask.priority,
        dueDate: initialTask.dueDate.split('T')[0],
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialTask]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError('Title is required');
      return;
    }
    if (!form.dueDate) {
      setError('Due date is required');
      return;
    }
    setError('');
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 bg-ink/40 flex items-center justify-center px-4 z-30">
      <div className="bg-paper border border-hairline rounded-sm p-6 w-full max-w-md">
        <p className="font-mono text-[11px] uppercase tracking-[0.15em] text-accent mb-1">
          {initialTask ? 'Manifest / Edit Entry' : 'Manifest / New Entry'}
        </p>
        <h2 className="font-display text-xl font-semibold mb-5">
          {initialTask ? 'Edit task' : 'New task'}
        </h2>

        {error && (
          <div className="mb-4 px-3 py-2 bg-priority-high/10 border-l-2 border-priority-high font-mono text-xs text-priority-high">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <Input
            id="title"
            label="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
          />

          <div className="mb-5">
            <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
              Description
            </label>
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2.5 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-body text-sm resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as TaskFormData['status'] })}
                className="w-full px-3 py-2 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-mono text-xs"
              >
                <option value="To Do">To Do</option>
                <option value="In Progress">In Progress</option>
                <option value="Done">Done</option>
              </select>
            </div>
            <div>
              <label className="block font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-1.5">
                Priority
              </label>
              <select
                value={form.priority}
                onChange={(e) => setForm({ ...form, priority: e.target.value as TaskFormData['priority'] })}
                className="w-full px-3 py-2 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-mono text-xs"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>
          </div>

          <Input
            id="dueDate"
            label="Due date"
            type="date"
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
          />

          <div className="flex gap-3 mt-2">
            <Button type="submit" isLoading={isLoading} className="flex-1">
              {initialTask ? 'Save changes' : 'Create task'}
            </Button>
            <Button type="button" variant="secondary" onClick={onCancel}>
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;