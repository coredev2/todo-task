interface EmptyStateProps {
  title: string;
  description?: string;
}

const Illustration = () => (
  <svg
    width="140"
    height="100"
    viewBox="0 0 140 100"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <rect
      x="10"
      y="20"
      width="120"
      height="60"
      rx="8"
      fill="url(#g)"
      opacity="0.95"
    />
    <circle cx="40" cy="50" r="8" fill="#fff" opacity="0.9" />
    <path d="M60 40h40v4H60zM60 48h30v4H60z" fill="#ffffff" opacity="0.85" />
    <defs>
      <linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stopColor="#E9D5FF" />
        <stop offset="1" stopColor="#C7F9FF" />
      </linearGradient>
    </defs>
  </svg>
);

const EmptyState = ({ title, description }: EmptyStateProps) => (
  <div className="text-center py-12 flex flex-col items-center gap-4">
    <div className="p-2 rounded-lg bg-gradient-to-tr from-white/40 to-white/20 shadow-inner">
      <Illustration />
    </div>
    <p className="text-xl font-semibold text-gray-800">{title}</p>
    {description && (
      <p className="text-sm text-gray-600 mt-1 max-w-md">{description}</p>
    )}
  </div>
);

export default EmptyState;
