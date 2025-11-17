import React from 'react';

interface LoadingOverlayProps {
  isLoading: boolean;
  message: string;
}

const LoadingOverlay: React.FC<LoadingOverlayProps> = ({ isLoading, message }) => {
  if (!isLoading) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-[100] flex flex-col items-center justify-center backdrop-blur-sm">
      <div className="w-16 h-16 border-4 border-slate-200 border-t-sky-500 rounded-full animate-spin"></div>
      <p className="mt-4 text-white text-lg font-semibold">{message}</p>
    </div>
  );
};

export default LoadingOverlay;
