import React from 'react';
import { Template, FieldType } from '../types';
import SectionComponent from './SectionComponent';
import { PlusIcon } from './icons/EditorIcons';

interface TemplateFormProps {
  template: Template;
  onUpdateField: (sectionId: string, fieldId: string, value: any) => void;
  onUpdateFieldLabel: (sectionId: string, fieldId: string, label: string) => void;
  onUpdateFieldNotes: (sectionId: string, fieldId: string, notes: string) => void;
  onUpdateSectionTitle: (sectionId: string, title: string) => void;
  onAddField: (sectionId: string, fieldType: FieldType) => void;
  onRemoveField: (sectionId: string, fieldId: string) => void;
  onAddSection: () => void;
  onCloneSection: (sectionId: string) => void;
  onRemoveSection: (sectionId: string) => void;
}

const TemplateForm: React.FC<TemplateFormProps> = ({
  template,
  onUpdateField,
  onUpdateFieldLabel,
  onUpdateFieldNotes,
  onUpdateSectionTitle,
  onAddField,
  onRemoveField,
  onAddSection,
  onCloneSection,
  onRemoveSection,
}) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [openSectionId, setOpenSectionId] = React.useState<string | null>(
    template.sections.length > 0 ? template.sections[0].id : null
  );

  const handleToggleSection = (sectionId: string) => {
    setOpenSectionId(prevId => (prevId === sectionId ? null : sectionId));
  };

  return (
    <div className="max-w-4xl mx-auto bg-white dark:bg-slate-800 p-6 md:p-8 rounded-xl shadow-lg">
      <div className="sticky top-0 z-10 bg-white dark:bg-slate-800 flex justify-between items-center mb-6 border-b pb-4 -mt-6 -mx-6 md:-mx-8 pt-6 px-6 md:px-8 dark:border-slate-700">
        <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">{template.name}</h2>
            <p className="text-slate-500 dark:text-slate-400">{template.description}</p>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex-shrink-0 ml-4 ${
            isEditing
              ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/50 dark:text-red-300 dark:hover:bg-red-900/70'
              : 'bg-sky-100 text-sky-700 hover:bg-sky-200 dark:bg-sky-900/50 dark:text-sky-300 dark:hover:bg-sky-900/70'
          }`}
        >
          {isEditing ? 'Finish Editing' : 'Edit Template'}
        </button>
      </div>

      <div className="space-y-4">
        {template.sections.map((section) => (
          <SectionComponent
            key={section.id}
            section={section}
            isEditing={isEditing}
            isOpen={openSectionId === section.id}
            onToggle={() => handleToggleSection(section.id)}
            onUpdateField={onUpdateField}
            onUpdateFieldLabel={onUpdateFieldLabel}
            onUpdateFieldNotes={onUpdateFieldNotes}
            onUpdateSectionTitle={onUpdateSectionTitle}
            onAddField={onAddField}
            onRemoveField={onRemoveField}
            onCloneSection={onCloneSection}
            onRemoveSection={onRemoveSection}
          />
        ))}
        {isEditing && (
            <div className="border-t dark:border-slate-700 pt-4 mt-6 flex justify-center">
                 <button
                    onClick={onAddSection}
                    className="flex items-center space-x-2 bg-green-100 text-green-800 hover:bg-green-200 dark:bg-green-900/50 dark:text-green-300 dark:hover:bg-green-900/70 font-semibold py-2 px-4 rounded-lg transition-colors"
                    >
                    <PlusIcon />
                    <span>Add New Section</span>
                </button>
            </div>
        )}
      </div>
    </div>
  );
};

export default TemplateForm;