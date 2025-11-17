import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title: string;
  children: React.ReactNode;
  confirmText?: string;
  cancelText?: string;
  confirmButtonClass?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  children,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  confirmButtonClass = 'bg-sky-600 hover:bg-sky-700',
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-[200] flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl max-w-md w-full text-slate-800 dark:text-slate-200 animate-slide-up"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-5 border-b dark:border-slate-700">
          <h2 id="modal-title" className="text-xl font-bold">{title}</h2>
        </div>
        <div className="p-6 text-sm">
          {children}
        </div>
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/50 rounded-b-lg flex justify-end space-x-4">
          {onConfirm && (
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-md font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
            >
              {cancelText}
            </button>
          )}
          <button
            onClick={() => {
              if (onConfirm) {
                onConfirm();
              } else {
                onClose();
              }
            }}
            className={`px-4 py-2 rounded-md font-medium text-white transition-colors ${confirmButtonClass}`}
          >
            {onConfirm ? confirmText : 'OK'}
          </button>
        </div>
      </div>
       <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        .animate-fade-in { animation: fade-in 0.2s ease-out forwards; }
        .animate-slide-up { animation: slide-up 0.3s ease-out forwards; }
      `}</style>
    </div>
  );
};

export default Modal;
