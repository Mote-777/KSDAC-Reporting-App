import React, { useState } from 'react';
import { Field, FieldType, Photo } from '../types';
import { TrashIcon } from './icons/EditorIcons';

interface FieldProps {
  field: Field;
  onUpdate: (fieldId: string, value: any) => void;
  isEditing: boolean;
  onRemove: () => void;
  onUpdateLabel?: (fieldId: string, label: string) => void;
}

const FieldComponent: React.FC<FieldProps> = ({ field, onUpdate, isEditing, onRemove, onUpdateLabel }) => {
    const [isUploading, setIsUploading] = useState(false);
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files) {
            const files = Array.from(e.target.files).slice(0, 4); // Limit to 4 photos
            if (files.length === 0) return;
            
            setIsUploading(true);
            const newPhotos: Photo[] = [...(field.value as Photo[])];
            let filesProcessed = 0;

            files.forEach((file: File) => {
                const reader = new FileReader();
                reader.onloadend = () => {
                    newPhotos.push({
                        id: `${file.name}-${Date.now()}`,
                        name: file.name,
                        dataUrl: reader.result as string,
                    });
                    
                    filesProcessed++;
                    if(filesProcessed === files.length){
                        onUpdate(field.id, newPhotos);
                        setIsUploading(false);
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };
    
    const removePhoto = (photoId: string) => {
        const updatedPhotos = (field.value as Photo[]).filter(p => p.id !== photoId);
        onUpdate(field.id, updatedPhotos);
    };

    const commonProps = {
        id: field.id,
        value: field.value as string | number,
        onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => onUpdate(field.id, e.target.value),
        className: "mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-slate-900 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white",
        placeholder: field.placeholder || ''
    };
    
    const renderInput = () => {
        switch (field.type) {
            case FieldType.TEXT:
            case FieldType.DATE:
                return <input type={field.type} {...commonProps} />;
            case FieldType.NUMBER:
                return <input type="number" {...commonProps} />;
            case FieldType.TEXTAREA:
                return <textarea {...commonProps} rows={4} />;
            case FieldType.PHOTOS:
                const photos = field.value as Photo[];
                return (
                    <div>
                        {isEditing && onUpdateLabel ? (
                            <input
                                type="text"
                                value={field.label}
                                onChange={(e) => onUpdateLabel(field.id, e.target.value)}
                                className="block w-full p-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm placeholder-slate-400 font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 mb-2"
                                placeholder="Field Label"
                            />
                        ) : (
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{field.label}</label>
                        )}
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-300 dark:border-slate-600 border-dashed rounded-md min-h-[130px]">
                            {isUploading ? (
                                <div className="space-y-1 text-center p-4">
                                    <div className="w-12 h-12 mx-auto border-2 border-slate-400 border-t-sky-500 rounded-full animate-spin"></div>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Processing photos...</p>
                                </div>
                            ) : (
                                <div className="space-y-1 text-center">
                                    <svg className="mx-auto h-12 w-12 text-slate-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                        <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                    <div className="flex text-sm text-slate-600 dark:text-slate-400">
                                        <label htmlFor={`file-upload-${field.id}`} className="relative cursor-pointer bg-white dark:bg-slate-700 rounded-md font-medium text-sky-600 hover:text-sky-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-sky-500">
                                            <span>Upload up to 4 files</span>
                                            <input id={`file-upload-${field.id}`} name={`file-upload-${field.id}`} type="file" className="sr-only" multiple accept="image/*" onChange={handleFileChange} />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                                </div>
                            )}
                        </div>
                        {photos.length > 0 && (
                            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                {photos.map(photo => (
                                    <div key={photo.id} className="relative group">
                                        <img src={photo.dataUrl} alt={photo.name} className="h-24 w-full object-cover rounded-md" />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-opacity flex items-center justify-center">
                                            <button onClick={() => removePhoto(photo.id)} className="p-1.5 bg-red-600 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            default:
                return null;
        }
    }

    if (field.type === FieldType.PHOTOS) {
         return <div>{renderInput()}</div>;
    }

    return (
        <div className="flex items-end space-x-2">
            <div className="flex-grow">
                 {isEditing && onUpdateLabel ? (
                        <input
                            type="text"
                            value={field.label}
                            onChange={(e) => onUpdateLabel(field.id, e.target.value)}
                            className="block w-full p-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-md text-sm shadow-sm placeholder-slate-400 font-medium text-slate-700 dark:text-slate-300 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 mb-1"
                            placeholder="Field Label"
                        />
                    ) : (
                        <label htmlFor={field.id} className="block text-sm font-medium text-slate-700 dark:text-slate-300">{field.label}</label>
                    )
                }
                {renderInput()}
            </div>
            {isEditing && onRemove && (
                <button onClick={onRemove} className="p-2 mb-1 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/50 rounded-full flex-shrink-0">
                    <TrashIcon />
                </button>
            )}
        </div>
    );
};

export default FieldComponent;
