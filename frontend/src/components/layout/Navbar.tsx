import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-hairline bg-paper sticky top-0 z-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-accent rounded-full" />
          <span className="font-display font-semibold text-lg tracking-tight">
            Dispatch
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline font-mono text-xs text-ink-muted">
            {user?.email}
          </span>
          <Button variant="secondary" onClick={logout} className="!py-1.5 !px-3 text-xs">
            Log out
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;