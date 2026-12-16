import { Menu, User } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/applications': 'Applications',
  '/kanban': 'Kanban Board',
  '/analytics': 'Analytics',
  '/profile': 'Profile',
};

function getPageTitle(pathname) {
  if (pathname.startsWith('/applications/')) {
    return 'Application Details';
  }
  return pageTitles[pathname] || 'JobTrack';
}

export default function Header({ isSidebarOpen, onMenuClick }) {
  const { pathname } = useLocation();
  const title = getPageTitle(pathname);

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 lg:hidden"
          aria-label="Open navigation menu"
          aria-expanded={isSidebarOpen}
        >
          <Menu className="h-5 w-5" />
        </button>
        <h1 className="text-lg font-semibold text-slate-900 sm:text-xl">
          {title}
        </h1>
      </div>

      {/* Profile/avatar placeholder */}
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 ring-1 ring-slate-200">
          <User className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}
