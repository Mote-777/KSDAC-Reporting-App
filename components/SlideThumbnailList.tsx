import React from 'react';
import { Slide } from '../types';

interface SlideThumbnailListProps {
  slides: Slide[];
  selectedSlideId: string;
  onSelectSlide: (id: string) => void;
}

const SlideThumbnailList: React.FC<SlideThumbnailListProps> = ({ slides, selectedSlideId, onSelectSlide }) => {
  return (
    <div className="w-full lg:w-[280px] flex-shrink-0 bg-slate-100 dark:bg-slate-900 p-4 lg:overflow-y-auto border-b lg:border-r lg:border-b-0 dark:border-slate-700">
      <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-200">Slides</h3>
      <div className="space-y-2">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            onClick={() => onSelectSlide(slide.id)}
            className={`p-2 rounded-lg cursor-pointer transition-all ${
              selectedSlideId === slide.id ? 'bg-sky-500 text-white shadow-md' : 'bg-white dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600'
            }`}
          >
            <div className="flex items-center space-x-3">
               <div className="font-bold text-sm">{index + 1}</div>
               <div className="text-sm truncate dark:text-slate-300">{slide.title}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SlideThumbnailList;
