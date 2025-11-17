import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { SunIcon, MoonIcon } from './icons/ThemeIcons';
import { HomeIcon, SettingsIcon } from './icons/EditorIcons';

interface HeaderProps {
  onGoHome: () => void;
  onSignOut: () => void;
  isAuthenticated: boolean;
  userEmail?: string | null;
  onGoToSettings: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onGoHome, onSignOut, isAuthenticated, userEmail, onGoToSettings }) => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-white dark:bg-slate-800 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button
              onClick={onGoToSettings}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-800"
              aria-label="Go to settings"
              title="Settings"
            >
              <SettingsIcon />
            </button>
            <button
              onClick={onGoHome}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-800"
              aria-label="Go to Homepage"
              title="Home"
            >
              <HomeIcon />
            </button>
            <div className="flex items-center space-x-1 sm:space-x-2">
              <div className="bg-sky-600 p-2 rounded-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
              <h1 className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
                SDA Report Generator
              </h1>
            </div>
          </div>
          <div className="flex items-center space-x-1 sm:space-x-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-sky-500 dark:focus:ring-offset-slate-800"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            {isAuthenticated && (
              <div className="flex items-center space-x-2 sm:space-x-4">
                {userEmail && (
                  <span className="text-sm text-slate-600 dark:text-slate-300 hidden sm:inline truncate" title={userEmail}>
                    {userEmail}
                  </span>
                )}
                <button
                  onClick={onSignOut}
                  className="px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors flex-shrink-0"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};