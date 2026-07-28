import type { Task } from '../../types/task.types';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

const priorityLabel: Record<Task['priority'], string> = {
  Low: 'LOW',
  Medium: 'MED',
  High: 'HIGH',
};

const statusDot: Record<Task['status'], string> = {
  'To Do': 'bg-status-todo',
  'In Progress': 'bg-status-progress',
  Done: 'bg-status-done',
};

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  const isDone = task.status === 'Done';

  return (
    <div className="relative bg-paper border border-hairline rounded-sm p-4 pr-10 hover:border-ink transition-colors group">
      {/* priority corner tag */}
      <div
        className={`absolute top-0 right-0 w-8 h-8 priority-${task.priority.toLowerCase()}`}
        style={{
          clipPath: 'polygon(100% 0, 0 0, 100% 100%)',
          backgroundColor:
            task.priority === 'High' ? '#A32F26' : task.priority === 'Medium' ? '#C1622B' : '#8B8F82',
        }}
        title={`${task.priority} priority`}
      />
      <span className="absolute top-1 right-1 font-mono text-[9px] text-paper font-medium">
        {priorityLabel[task.priority]}
      </span>

      <div className="flex items-start justify-between mb-2 gap-2">
        <h3 className={`font-display font-medium text-ink leading-snug ${isDone ? 'line-through text-ink-muted' : ''}`}>
          {task.title}
        </h3>
      </div>

      {task.description && (
        <p className="text-sm text-ink-muted mb-3 line-clamp-2">{task.description}</p>
      )}

      <div className="flex items-center gap-3 mb-3">
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
          <span className={`w-1.5 h-1.5 rounded-full ${statusDot[task.status]}`} />
          {task.status.toUpperCase()}
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          Due {formatDate(task.dueDate)}
        </span>
      </div>

      <div className="flex gap-3 pt-2 border-t border-hairline opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={() => onEdit(task)}
          className="font-mono text-[11px] uppercase tracking-wide text-ink-muted hover:text-accent"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="font-mono text-[11px] uppercase tracking-wide text-ink-muted hover:text-priority-high"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;