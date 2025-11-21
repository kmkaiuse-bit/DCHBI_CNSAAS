import React, { useState, useEffect } from 'react';
import DCHBIDesign from './components/DCHBIDesign';
import DCHBIDesignDark from './components/DCHBIDesignDark';
import { Sun, Moon } from 'lucide-react';

function App() {
  const [isDark, setIsDark] = useState(false);

  // Load theme preference from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      setIsDark(true);
    }
  }, []);

  // Save theme preference when changed
  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    localStorage.setItem('theme', newTheme ? 'dark' : 'light');
  };

  return (
    <>
      {/* Theme Toggle Button */}
      <button
        onClick={toggleTheme}
        className={`fixed top-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg hover:scale-110 ${
          isDark
            ? 'bg-slate-800 border border-slate-700 text-emerald-400 hover:bg-slate-700'
            : 'bg-white border border-slate-200 text-[#990033] hover:bg-slate-50'
        }`}
        aria-label="Toggle theme"
      >
        {isDark ? <Sun size={22} strokeWidth={2} /> : <Moon size={22} strokeWidth={2} />}
      </button>

      {/* Render appropriate theme */}
      {isDark ? <DCHBIDesignDark /> : <DCHBIDesign />}
    </>
  );
}

export default App;
