import React from 'react';

interface UndoRedoControlsProps {
  onUndo: () => void;
  onRedo: () => void;
  canUndo: boolean;
  canRedo: boolean;
}

const UndoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M9.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L7.414 9H15a1 1 0 110 2H7.414l2.293 2.293a1 1 0 010 1.414z" clipRule="evenodd" />
    </svg>
);

const RedoIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
    </svg>
);

export const UndoRedoControls: React.FC<UndoRedoControlsProps> = ({ onUndo, onRedo, canUndo, canRedo }) => {
  return (
    <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-50 flex items-center space-x-2 bg-white dark:bg-slate-800 p-2 rounded-full shadow-lg border dark:border-slate-600">
      <button
        onClick={onUndo}
        disabled={!canUndo}
        className="p-2 rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 disabled:text-slate-300 dark:disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
        aria-label="Undo"
        title="Undo"
      >
        <UndoIcon />
      </button>
      <div className="w-px h-6 bg-slate-200 dark:bg-slate-600"></div>
      <button
        onClick={onRedo}
        disabled={!canRedo}
        className="p-2 rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 disabled:text-slate-300 dark:disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
        aria-label="Redo"
        title="Redo"
      >
        <RedoIcon />
      </button>
    </div>
  );
};