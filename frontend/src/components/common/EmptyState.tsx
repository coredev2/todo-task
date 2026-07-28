interface EmptyStateProps {
  title: string;
  description?: string;
}

const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="text-center py-12">
    <p className="text-lg font-medium text-gray-700">{title}</p>
    {description && <p className="text-sm text-gray-500 mt-1">{description}</p>}
  </div>
);

export default EmptyState;