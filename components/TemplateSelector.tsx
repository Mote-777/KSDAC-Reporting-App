import React from 'react';
import { TEMPLATES } from '../templates';

interface TemplateSelectorProps {
  selectedTemplateId: string;
  onTemplateChange: (id: string) => void;
}

const TemplateSelector: React.FC<TemplateSelectorProps> = ({ selectedTemplateId, onTemplateChange }) => {
  return (
    <div className="mb-8 max-w-2xl mx-auto">
      <label htmlFor="template-select" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 text-center">
        Choose a Report Template
      </label>
      <select
        id="template-select"
        value={selectedTemplateId}
        onChange={(e) => onTemplateChange(e.target.value)}
        className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md shadow-sm text-center dark:bg-slate-700 dark:border-slate-600 dark:text-white"
      >
        {TEMPLATES.map((template) => (
          <option key={template.id} value={template.id}>
            {template.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default TemplateSelector;