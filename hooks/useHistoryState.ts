import { useState, useCallback } from 'react';

export const useHistoryState = <T>(initialState: T) => {
  const [history, setHistory] = useState<T[]>([initialState]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const canUndo = currentIndex > 0;
  const canRedo = currentIndex < history.length - 1;

  const setState = useCallback((newState: T | ((prevState: T) => T)) => {
    setHistory(prevHistory => {
      const currentState = prevHistory[currentIndex];
      const nextState = typeof newState === 'function' ? (newState as (prevState: T) => T)(currentState) : newState;
      
      // Avoid adding duplicate states to history
      if (JSON.stringify(currentState) === JSON.stringify(nextState)) {
        return prevHistory;
      }

      // When a new state is set, clear the "redo" history
      const newHistory = prevHistory.slice(0, currentIndex + 1);
      newHistory.push(nextState);
      setCurrentIndex(newHistory.length - 1);
      return newHistory;
    });
  }, [currentIndex]);

  const undo = useCallback(() => {
    if (canUndo) {
      setCurrentIndex(prevIndex => prevIndex - 1);
    }
  }, [canUndo]);

  const redo = useCallback(() => {
    if (canRedo) {
      setCurrentIndex(prevIndex => prevIndex + 1);
    }
  }, [canRedo]);

  const resetHistory = useCallback((newState: T) => {
      setHistory([newState]);
      setCurrentIndex(0);
  }, []);

  return {
    state: history[currentIndex],
    setState,
    undo,
    redo,
    canUndo,
    canRedo,
    resetHistory,
  };
};
