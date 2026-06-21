import { useEffect, useState } from 'react';
import { FaMoon, FaSun } from 'react-icons/fa';

function DarkModeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('shreeji-theme');
    // Default to light theme when there's no saved preference
    const initialDark = saved ? saved === 'dark' : false;
    setDark(initialDark);
    document.documentElement.classList.toggle('dark', initialDark);
    document.body.classList.toggle('dark', initialDark);
  }, []);

  const toggleMode = () => {
    const nextMode = !dark;
    setDark(nextMode);
    document.documentElement.classList.toggle('dark', nextMode);
    document.body.classList.toggle('dark', nextMode);
    localStorage.setItem('shreeji-theme', nextMode ? 'dark' : 'light');
  };

  return (
    <button
      type="button"
      onClick={toggleMode}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 text-slate-700 transition hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-200"
      aria-label="Toggle dark mode"
    >
      {dark ? <FaSun /> : <FaMoon />}
    </button>
  );
}

export default DarkModeToggle;
