import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';
import DarkModeToggle from './DarkModeToggle';

const links = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Products', path: '/products' },
  { name: 'Manufacturing', path: '/manufacturing' },
  { name: 'Export & Wholesale', path: '/export-wholesale' },
  { name: 'Contact', path: '/contact' }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location]);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-cream/95 backdrop-blur dark:border-slate-700/50 dark:bg-slate-950/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Link to="/" className="flex items-center gap-3 text-xl font-semibold text-primary">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-2xl text-slate-950">S</span>
          <div className="space-y-0.5">
            <p>Shree Ji Ventures</p>
            <p className="text-sm font-normal text-slate-500 dark:text-slate-400">Nature's Power, Protecting Your Health</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive ? 'bg-primary text-white' : 'text-slate-700 hover:text-primary dark:text-slate-300'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
          <DarkModeToggle />
        </nav>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
          aria-label="Toggle menu"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200/80 bg-white px-6 pb-6 pt-4 shadow-lg dark:border-slate-700/80 dark:bg-slate-950/95 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 text-base transition ${
                    isActive ? 'bg-primary text-white' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <DarkModeToggle />
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
