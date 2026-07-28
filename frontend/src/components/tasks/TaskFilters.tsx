import type { TaskFilters as TaskFiltersType } from '../../types/task.types';

interface TaskFiltersProps {
  filters: TaskFiltersType;
  onChange: (filters: TaskFiltersType) => void;
}

const TaskFiltersBar = ({ filters, onChange }: TaskFiltersProps) => {
  return (
    <div className="flex flex-col sm:flex-row gap-3 mb-6">
      <input
        type="text"
        placeholder="Search by title…"
        value={filters.search || ''}
        onChange={(e) => onChange({ ...filters, search: e.target.value, page: 1 })}
        className="flex-1 px-3 py-2 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-body text-sm"
      />
      <select
        value={filters.status || ''}
        onChange={(e) => onChange({ ...filters, status: e.target.value as TaskFiltersType['status'], page: 1 })}
        className="px-3 py-2 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-mono text-xs uppercase"
      >
        <option value="">All statuses</option>
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Done">Done</option>
      </select>
      <select
        value={filters.priority || ''}
        onChange={(e) => onChange({ ...filters, priority: e.target.value as TaskFiltersType['priority'], page: 1 })}
        className="px-3 py-2 bg-paper border-b-2 border-hairline focus:border-accent focus:outline-none font-mono text-xs uppercase"
      >
        <option value="">All priorities</option>
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>
    </div>
  );
};

export default TaskFiltersBar;