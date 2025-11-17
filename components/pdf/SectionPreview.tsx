import React from 'react';
import { Section, Field, FieldType, Photo } from '../../types';

interface SectionPreviewProps {
    section: Section;
    theme: any;
    framedPhotos: Record<string, string>;
    isFraming: boolean;
}

const getFieldValueForPreview = (field: Field) => {
    if(field.type === FieldType.PHOTOS) {
        return `${(field.value as Photo[]).length} photo(s) uploaded`;
    }
    return String(field.value) + (field.notes ? ` (${field.notes})` : '');
}

const SectionPreview: React.FC<SectionPreviewProps> = ({ section, theme, framedPhotos, isFraming }) => {
    const headStyles: React.CSSProperties = {
        backgroundColor: `#${theme.pptx.primary}`,
        color: `#${theme.pptx.textOnPrimary}`
    };
    const evenRowStyles: React.CSSProperties = {
        backgroundColor: `#${theme.pptx.secondary}`
    };
    const titleStyles: React.CSSProperties = {
        color: `#${theme.pptx.accent}`
    };
    const bodyTextColor = `#${theme.pptx.text}`;

    const mainFields = section.fields.filter(f => f.type !== FieldType.PHOTOS);
    const photoFields = section.fields.filter(f => f.type === FieldType.PHOTOS);
    
    return (
        <div className="mb-12">
            <h2 className="text-xl font-bold mb-4" style={titleStyles}>{section.title}</h2>
            
            {/* Main Table */}
            {mainFields.length > 0 && (
                <div className="overflow-x-auto rounded-lg shadow-md border border-slate-200 bg-white">
                    <table className="w-full text-sm text-left">
                        <thead >
                            <tr style={headStyles}>
                                {section.isTable && section.columns ? (
                                    section.columns.map(col => <th key={col} scope="col" className="px-6 py-3">{col}</th>)
                                ) : (
                                    <>
                                        <th scope="col" className="px-6 py-3">Field</th>
                                        <th scope="col" className="px-6 py-3">Details</th>
                                    </>
                                )}
                            </tr>
                        </thead>
                        <tbody>
                            {mainFields.map((field, index) => (
                                <tr key={field.id} className="border-b border-slate-200" style={{ color: bodyTextColor, ...(index % 2 !== 0 ? evenRowStyles : {})}}>
                                    {section.isTable && section.columns ? (
                                        <>
                                            <td className="px-6 py-4 font-medium">{field.label}</td>
                                            <td className="px-6 py-4">{String(field.value)}</td>
                                            {(field.notes || '').split(',').map((note, i) => (
                                            <td key={i} className="px-6 py-4">{note.trim()}</td>
                                            ))}
                                            {/* Fill empty cells if notes don't cover all columns */}
                                            {Array.from({ length: Math.max(0, (section.columns.length - 2) - (field.notes?.split(',').length || 0)) }).map((_, i) => (
                                                <td key={`pad-${i}`} className="px-6 py-4"></td>
                                            ))}
                                        </>
                                    ) : (
                                        <>
                                            <td className="px-6 py-4 font-medium">{field.label}</td>
                                            <td className="px-6 py-4">{getFieldValueForPreview(field)}</td>
                                        </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            
            {/* Photo Groups */}
            {photoFields.length > 0 && (
                <div className="mt-6 space-y-6">
                    {photoFields.map(photoField => {
                        const photos = (photoField.value as Photo[]) || [];
                        if (photos.length === 0) return null;

                        let headerLabel = photoField.label;
                        if (photoField.id.endsWith('-photos')) {
                            const parentId = photoField.id.replace('-photos', '');
                            const parentField = mainFields.find(f => f.id === parentId);
                            if (parentField) {
                                headerLabel = `Photos for: ${parentField.label}`;
                            }
                        }

                        return (
                            <div key={photoField.id}>
                                <h3 className="text-md font-semibold mb-2" style={{ color: bodyTextColor }}>{headerLabel}</h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {photos.slice(0, 4).map(photo => (
                                        <div key={photo.id} className="relative w-full h-auto object-cover rounded-md shadow bg-slate-200 aspect-video">
                                            {isFraming ? (
                                                <div className="flex items-center justify-center h-full">
                                                    <span className="text-slate-500 text-xs animate-pulse">Updating...</span>
                                                </div>
                                            ) : (
                                                <img
                                                    src={framedPhotos[photo.id] || photo.dataUrl}
                                                    alt={photo.name}
                                                    className="w-full h-auto"
                                                />
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default SectionPreview;
