import { useEffect, useMemo, useState } from 'react';
import { Bell, LogOut, Moon, Search, Sun, UserCircle2, Menu, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const menuButtons = [
  { label: 'Dashboard', path: '/' },
  { label: 'Dispatch', path: '/dispatch' },
  { label: 'Trips', path: '/active-trips' },
];

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');

  const commands = useMemo(
    () => [
      { label: 'Go to dashboard', path: user?.role === 'admin' ? '/admin' : user?.role === 'user' ? '/user' : '/agent' },
      { label: 'Create dispatch', path: '/dispatch' },
      { label: 'View active trips', path: '/active-trips' },
      { label: 'Trip scheduler', path: '/user/scheduler' },
      { label: 'Maintenance log', path: '/user/maintenance' },
      { label: 'Expense tracker', path: '/user/expenses' },
      { label: 'Fuel log (agent)', path: '/agent/fuel-log' },
    ],
    [user],
  );

  const matches = commands.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const handleKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
      if (event.key === 'Escape') {
        setSearchOpen(false);
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleCommandSelect = (path) => {
    setSearchOpen(false);
    setQuery('');
    navigate(path);
  };

  return (
    <>
      <header className="app-header">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="brand">TransitOps</div>
          <div className="hidden lg:flex items-center gap-2 rounded-lg bg-slate-800/40 px-3 py-2 text-xs text-slate-300 border border-slate-700/50">
            <Search className="h-3.5 w-3.5" />
            <span>Ctrl + K to search</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2 lg:gap-1">
          {menuButtons.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) =>
                `px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition ${
                  isActive 
                    ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' 
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            type="button" 
            className="p-2 hover:bg-slate-800/50 rounded-lg text-slate-300 hover:text-white transition"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>
          <button 
            type="button" 
            className="p-2 hover:bg-slate-800/50 rounded-lg text-slate-300 hover:text-white transition"
            onClick={toggleTheme} 
            aria-label="Toggle dark mode"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button 
            type="button" 
            className="p-2 hover:bg-slate-800/50 rounded-lg text-slate-300 hover:text-white transition relative"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>
          <div className="hidden sm:flex items-center gap-2 rounded-lg bg-slate-800/40 px-3 py-2 text-sm text-slate-200 border border-slate-700/50">
            <UserCircle2 className="h-4 w-4" />
            <span className="font-medium">{user?.name}</span>
          </div>
          <button 
            type="button" 
            className="px-3 sm:px-4 py-2 rounded-lg text-sm font-medium bg-slate-700/50 hover:bg-slate-700 text-slate-100 transition flex items-center gap-2"
            onClick={() => { logout(); navigate('/login'); }}
          >
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </button>
          <button
            type="button"
            className="md:hidden p-2 hover:bg-slate-800/50 rounded-lg text-slate-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed top-16 left-0 right-0 md:hidden bg-slate-900/95 backdrop-blur-md border-b border-slate-700/50 z-20">
          <nav className="flex flex-col gap-1 p-4">
            {menuButtons.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-blue-600/20 text-blue-400'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`
                }
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      )}

      {/* Command Palette */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 px-4 py-6 sm:px-6 flex items-center justify-center">
          <div className="w-full max-w-2xl rounded-xl bg-slate-900 p-6 shadow-2xl ring-1 ring-white/10 border border-slate-800">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <p className="text-xs uppercase tracking-widest font-semibold text-slate-500">Search commands</p>
                <h2 className="mt-2 text-xl font-bold text-white">Command Palette</h2>
              </div>
              <button
                onClick={() => setSearchOpen(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="relative mb-4">
              <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="Search pages..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            <div className="space-y-1 max-h-72 overflow-y-auto">
              {matches.length > 0 ? (
                matches.map((item) => (
                  <button
                    key={item.path}
                    onClick={() => handleCommandSelect(item.path)}
                    className="w-full text-left px-4 py-3 rounded-lg hover:bg-slate-800/50 text-slate-200 hover:text-white transition text-sm"
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <div className="px-4 py-8 text-center text-slate-400 text-sm">
                  No commands found
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
