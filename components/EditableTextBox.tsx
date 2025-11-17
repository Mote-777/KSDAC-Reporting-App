import React, { useState, useRef, useEffect } from 'react';
import { TextBox } from '../types';
import { TrashIcon } from './icons/EditorIcons';

interface EditableTextBoxProps {
  textBox: TextBox;
  containerRef: React.RefObject<HTMLDivElement>;
  onUpdate: (textBox: TextBox) => void;
  onDelete: (textBoxId: string) => void;
}

const EditableTextBox: React.FC<EditableTextBoxProps> = ({ textBox, containerRef, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [initialResizeState, setInitialResizeState] = useState({ x: 0, width: 0 });
  
  const textRef = useRef<HTMLDivElement>(null);
  const colorInputRef = useRef<HTMLInputElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    // Only drag if not clicking on the contentEditable part itself or controls
    const target = e.target as HTMLElement;
    if ((textRef.current?.contains(target) && target.isContentEditable) || target.closest('.edit-controls') || target.closest('.resize-handle')) {
      return;
    }
    
    e.preventDefault();
    setIsDragging(true);

    const elementRect = e.currentTarget.getBoundingClientRect();

    setDragStart({
      x: e.clientX - elementRect.left,
      y: e.clientY - elementRect.top,
    });
  };
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging || !containerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      let newX = ((e.clientX - containerRect.left - dragStart.x) / containerRect.width) * 100;
      let newY = ((e.clientY - containerRect.top - dragStart.y) / containerRect.height) * 100;

      const elementWidthPercent = (textRef.current!.offsetWidth / containerRect.width) * 100;
      const elementHeightPercent = (textRef.current!.offsetHeight / containerRect.height) * 100;

      // Clamp values to stay within bounds
      newX = Math.max(0, Math.min(newX, 100 - elementWidthPercent));
      newY = Math.max(0, Math.min(newY, 100 - elementHeightPercent));

      onUpdate({ ...textBox, x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragStart, textBox, onUpdate, containerRef]);
  
  const handleResizeMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation(); // Stop it from triggering the drag
    
    setIsResizing(true);
    setInitialResizeState({
      x: e.clientX,
      width: textRef.current!.offsetWidth, // width in pixels
    });
  };

  useEffect(() => {
    const handleResizeMouseMove = (e: MouseEvent) => {
        if (!isResizing || !containerRef.current || !textRef.current) return;

        const dx = e.clientX - initialResizeState.x;
        const containerWidth = containerRef.current.offsetWidth;
        const newWidthPx = initialResizeState.width + dx;
        
        // Convert pixel width to percentage
        let newWidthPercent = (newWidthPx / containerWidth) * 100;

        // Clamp values
        newWidthPercent = Math.max(10, Math.min(newWidthPercent, 100 - textBox.x)); // Min 10%, max up to the edge of the container

        onUpdate({ ...textBox, width: newWidthPercent });
    };

    const handleResizeMouseUp = () => {
        setIsResizing(false);
    };

    if (isResizing) {
        window.addEventListener('mousemove', handleResizeMouseMove);
        window.addEventListener('mouseup', handleResizeMouseUp);
    }

    return () => {
        window.removeEventListener('mousemove', handleResizeMouseMove);
        window.removeEventListener('mouseup', handleResizeMouseUp);
    };
  }, [isResizing, initialResizeState, textBox, onUpdate, containerRef]);


  const handleBlur = () => {
    // A setTimeout of 0 is used to delay the blur logic.
    // This allows click events on other elements (like the edit controls)
    // to be processed and for focus to shift *before* we check whether to exit editing mode.
    // This resolves a race condition that previously caused the controls to become disabled
    // before their action could be triggered.
    setTimeout(() => {
      // Find the root element of this component instance using the ref.
      const componentRoot = textRef.current?.closest('.group.absolute');
      
      // If the component has been unmounted (e.g., deleted), the root will be null.
      // If the new active element is still within this component (e.g., a toolbar button was clicked),
      // we should not exit editing mode.
      if (!componentRoot || componentRoot.contains(document.activeElement)) {
        return;
      }
      
      // If we've reached here, it means focus has genuinely moved outside the component.
      // Save the latest text and exit editing mode.
      if (textRef.current) {
        onUpdate({ ...textBox, text: textRef.current.innerHTML });
      }
      setIsEditing(false);
    }, 0);
  };

  const handleFocus = () => {
      setIsEditing(true);
  }

  const handleStyleChange = (property: keyof React.CSSProperties, value: any) => {
    onUpdate({
        ...textBox,
        style: {
            ...textBox.style,
            [property]: value,
        },
    });
  };

  const currentFontSize = parseInt(String(textBox.style.fontSize || '16').replace(/\D/g, ''), 10);
  
  return (
    <div
      onMouseDown={handleMouseDown}
      className={`group absolute p-2 rounded transition-shadow cursor-move pointer-events-auto ${isDragging ? 'shadow-2xl z-20' : 'shadow-md'} ${isEditing ? 'border border-dashed border-sky-400' : 'border border-transparent'}`}
      style={{
        left: `${textBox.x}%`,
        top: `${textBox.y}%`,
        width: `${textBox.width}%`,
        ...textBox.style,
        lineHeight: 1.4,
      }}
    >
        <div className={`edit-controls absolute -top-8 left-0 flex items-center gap-1 bg-slate-800 p-1 rounded-md shadow-lg z-30 transition-opacity ${isEditing ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
            <button onClick={() => handleStyleChange('fontSize', `${currentFontSize - 2}px`)} className="text-white px-2 text-sm">-</button>
            <span className="text-white text-xs">{currentFontSize}px</span>
            <button onClick={() => handleStyleChange('fontSize', `${currentFontSize + 2}px`)} className="text-white px-2 text-sm">+</button>
            <input ref={colorInputRef} type="color" value={textBox.style.color as string || '#FFFFFF'} onChange={e => handleStyleChange('color', e.target.value)} className="w-6 h-6 bg-transparent border-none cursor-pointer" />
            <button onClick={() => onDelete(textBox.id)} className="text-red-400 hover:text-red-500 p-1"><TrashIcon /></button>
        </div>
        
      <div
        ref={textRef}
        contentEditable
        suppressContentEditableWarning
        onFocus={handleFocus}
        onBlur={handleBlur}
        dangerouslySetInnerHTML={{ __html: textBox.text }}
        className="outline-none focus:ring-2 focus:ring-sky-400 focus:ring-inset rounded min-h-[1em]"
      />
      
      <div
          onMouseDown={handleResizeMouseDown}
          className={`resize-handle absolute -bottom-1 -right-1 w-3 h-3 bg-sky-500/80 border-2 border-white dark:border-slate-800 cursor-se-resize rounded-full transition-opacity pointer-events-auto ${isEditing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}
          title="Resize"
      />
    </div>
  );
};

export default EditableTextBox;
