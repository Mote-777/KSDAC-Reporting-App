import { useEffect, useCallback } from 'react';
import { Template, Field, Section, FieldType, Photo } from '../types';
import { TEMPLATES } from '../templates';
import { getItem, setItem } from '../utils/storage';
import { useHistoryState } from './useHistoryState';

export const useTemplateData = (templateId: string) => {
  const { 
    state: templateData, 
    setState: setTemplateDataWithHistory, 
    undo, 
    redo, 
    canUndo, 
    canRedo,
    resetHistory
  } = useHistoryState<Template | null>(null);


  useEffect(() => {
    const loadData = async () => {
        try {
            const savedData = await getItem<Template>(`template-${templateId}`);
            if (savedData) {
                resetHistory(savedData);
            } else {
                const freshTemplate = TEMPLATES.find(t => t.id === templateId);
                resetHistory(freshTemplate ? JSON.parse(JSON.stringify(freshTemplate)) : null);
            }
        } catch (error) {
            console.error("Failed to load or parse template data from IndexedDB", error);
            const freshTemplate = TEMPLATES.find(t => t.id === templateId);
            resetHistory(freshTemplate ? JSON.parse(JSON.stringify(freshTemplate)) : null);
        }
    };
    loadData();
  }, [templateId, resetHistory]);

  useEffect(() => {
    if (templateData) {
        const saveData = async () => {
            try {
                await setItem(`template-${templateId}`, templateData);
            } catch (error) {
                console.error("Failed to save template data to IndexedDB", error);
            }
        };
        saveData();
    }
  }, [templateData, templateId]);

  const updateField = useCallback((sectionId: string, fieldId: string, value: string | number | Photo[]) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSections = prev.sections.map(section => {
        if (section.id === sectionId) {
          const newFields = section.fields.map(field => {
            if (field.id === fieldId) {
              return { ...field, value };
            }
            return field;
          });
          return { ...section, fields: newFields };
        }
        return section;
      });
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);

  const updateFieldLabel = useCallback((sectionId: string, fieldId: string, label: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSections = prev.sections.map(section => {
        if (section.id === sectionId) {
          const newFields = section.fields.map(field => {
            if (field.id === fieldId) {
              return { ...field, label };
            }
            return field;
          });
          return { ...section, fields: newFields };
        }
        return section;
      });
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);

  const updateFieldNotes = useCallback((sectionId: string, fieldId: string, notes: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSections = prev.sections.map(section => {
        if (section.id === sectionId) {
          const newFields = section.fields.map(field => {
            if (field.id === fieldId) {
              return { ...field, notes };
            }
            return field;
          });
          return { ...section, fields: newFields };
        }
        return section;
      });
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);

  const updateSectionTitle = useCallback((sectionId: string, title: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSections = prev.sections.map(s => s.id === sectionId ? { ...s, title } : s);
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);

  const addField = useCallback((sectionId: string, fieldType: FieldType) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const section = prev.sections.find(s => s.id === sectionId);
      const newField: Field = {
        id: `custom-field-${Date.now()}`,
        label: 'New Item',
        type: fieldType,
        value: fieldType === FieldType.PHOTOS ? [] : (fieldType === FieldType.NUMBER ? 0 : ''),
      };

      if (section?.isTable && section.columns) {
        const notesColumnCount = section.columns.length - 2;
        if (notesColumnCount > 0) {
           newField.notes = Array(notesColumnCount).fill('').join(',');
        }
      }
      
      const newSections = prev.sections.map(s => {
        if (s.id === sectionId) {
          const newFields = [...s.fields];
          // Insert new field before the photo fields for better UX in tables
          let insertIndex = newFields.findIndex(f => f.type === FieldType.PHOTOS);
          if (insertIndex === -1) {
            insertIndex = newFields.length;
          }
          newFields.splice(insertIndex, 0, newField);
          return { ...s, fields: newFields };
        }
        return s;
      });
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);

  const removeField = useCallback((sectionId: string, fieldId: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSections = prev.sections.map(s => {
        if (s.id === sectionId) {
          // Also remove the associated photo field, if it exists by convention (e.g., fieldId-photos)
          const photoFieldId = `${fieldId}-photos`;
          return { ...s, fields: s.fields.filter(f => f.id !== fieldId && f.id !== photoFieldId) };
        }
        return s;
      });
      return { ...prev, sections: newSections };
    });
  }, [setTemplateDataWithHistory]);
  
  const addSection = useCallback(() => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const newSection: Section = {
        id: `custom-section-${Date.now()}`,
        title: 'New Custom Section',
        fields: [],
      };
      return { ...prev, sections: [...prev.sections, newSection] };
    });
  }, [setTemplateDataWithHistory]);

  const cloneSection = useCallback((sectionId: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      const sectionToClone = prev.sections.find(s => s.id === sectionId);
      if (!sectionToClone) return prev;

      // Deep copy the section
      const clonedSection: Section = JSON.parse(JSON.stringify(sectionToClone));
      
      // Assign new unique IDs
      clonedSection.id = `custom-section-${Date.now()}`;
      clonedSection.fields.forEach(f => f.id = `custom-field-${Date.now()}-${Math.random()}`);

      const originalIndex = prev.sections.findIndex(s => s.id === sectionId);
      const tempSections = [...prev.sections];
      tempSections.splice(originalIndex + 1, 0, clonedSection);
      
      // Re-number all sections that have a numbered title format (e.g., "1. Title")
      let sectionCounter = 1;
      const renumberedSections = tempSections.map(section => {
        const titleMatch = section.title.match(/^\d+\.\s+(.*)/);
        if (titleMatch && titleMatch[1]) {
          const titleText = titleMatch[1];
          const newTitle = `${sectionCounter}. ${titleText}`;
          sectionCounter++;
          return { ...section, title: newTitle };
        }
        return section; // Return unchanged if it's not a numbered section
      });
      
      return { ...prev, sections: renumberedSections };
    });
  }, [setTemplateDataWithHistory]);
  
  const removeSection = useCallback((sectionId: string) => {
    setTemplateDataWithHistory(prev => {
      if (!prev) return null;
      return { ...prev, sections: prev.sections.filter(s => s.id !== sectionId) };
    });
  }, [setTemplateDataWithHistory]);

  const resetTemplateData = useCallback((id: string) => {
      const freshTemplate = TEMPLATES.find(t => t.id === id);
      const templateCopy = freshTemplate ? JSON.parse(JSON.stringify(freshTemplate)) : null;
      resetHistory(templateCopy);
      if (templateCopy) {
        setItem(`template-${id}`, templateCopy).catch(err => console.error("Error resetting template in DB", err));
      }
  }, [resetHistory]);

  return { 
    templateData, 
    updateField,
    updateFieldLabel,
    updateFieldNotes,
    updateSectionTitle,
    addField,
    removeField,
    addSection,
    cloneSection,
    removeSection,
    setTemplateData: setTemplateDataWithHistory,
    resetTemplateData,
    undoTemplateChange: undo,
    redoTemplateChange: redo,
    canUndoTemplateChange: canUndo,
    canRedoTemplateChange: canRedo,
  };
};