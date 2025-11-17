import React, { useRef } from 'react';
import { ExportIcon, ImportIcon, PlusIcon } from './icons/EditorIcons';
import { RecentReport } from '../types';

interface SaveLoadManagerProps {
  onExport: () => void;
  onImport: (file: File) => void;
  onNewReport: () => void;
  recentReports: RecentReport[];
  onLoadRecent: (reportId: string) => void;
}

const SaveLoadManager: React.FC<SaveLoadManagerProps> = ({ onExport, onImport, onNewReport, recentReports, onLoadRecent }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
    }
    // Reset file input to allow importing the same file again
    if(event.target) {
        event.target.value = '';
    }
  };

  return (
    <div className="max-w-4xl mx-auto my-8 p-6 bg-white dark:bg-slate-800 rounded-xl shadow-lg">
      <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-4">Manage Report File</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          onClick={onNewReport}
          className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white hover:bg-blue-700 font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          <PlusIcon />
          <span>New Report</span>
        </button>
        <button
          onClick={onExport}
          className="flex-1 flex items-center justify-center space-x-2 bg-sky-600 text-white hover:bg-sky-700 font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          <ExportIcon />
          <span>Save Report</span>
        </button>
        <button
          onClick={handleImportClick}
          className="flex-1 flex items-center justify-center space-x-2 bg-green-600 text-white hover:bg-green-700 font-semibold py-2 px-4 rounded-lg transition-colors"
        >
          <ImportIcon />
          <span>Load Saved Report</span>
        </button>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".zip"
            className="hidden"
        />
      </div>
       <p className="text-sm text-slate-500 dark:text-slate-400 mt-4 text-center">
            Your work is automatically saved in your browser. Use <strong>Save Report</strong> to save a permanent file to your device and add it to your recent reports below.
       </p>
       
       <div className="mt-6 border-t dark:border-slate-700 pt-6">
        <h4 className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-3">Recent Reports</h4>
        {recentReports.length > 0 ? (
          <ul className="space-y-2">
            {recentReports.map(report => (
              <li key={report.id}>
                <button
                  onClick={() => onLoadRecent(report.id)}
                  className="w-full text-left p-3 bg-slate-100 hover:bg-sky-100 dark:bg-slate-700 dark:hover:bg-sky-900/50 rounded-lg transition-colors flex justify-between items-center group"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-slate-800 dark:text-slate-200 group-hover:text-sky-800 dark:group-hover:text-sky-300 truncate">{report.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Saved: {new Date(report.timestamp).toLocaleString()}
                    </p>
                  </div>
                  <span className="text-sky-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity ml-4 flex-shrink-0">Load &raquo;</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center py-4 px-3 bg-slate-50 dark:bg-slate-700/50 rounded-md">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              No recent reports found.
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Save a report to see it here for quick access.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SaveLoadManager;