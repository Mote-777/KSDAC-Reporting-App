import React, { useRef, useEffect } from 'react';
import { Section, Photo, ChartData, SlideStyle } from '../types';
import { useGeminiChat } from '../hooks/useGeminiChat';

interface ChatWithAIProps {
  slideContent: Section;
  onContentChange: (newContent: Section) => void;
  onGenerateImage: (prompt: string, options?: { photoToEditId?: string; style?: string; aspectRatio?: any; }) => void;
  onGenerateMaskedImage: (prompt: string, mask: string, options: { photoToEditId?: string }) => void;
  onChartUpdate: (config: ChartData) => void;
  aiImage?: string;
  aiChart?: { config: ChartData };
  activePhoto?: Photo | null;
  highlightMask: string | null;
  onStyleSlide: (style: { backgroundColor?: string; pattern?: string; backgroundImagePrompt?: string }) => void;
  onStyleText: (style: { target: 'title' | 'body'; fontFamily?: string; fontSize?: string; color?: string; textAlign?: 'left' | 'center' | 'right' | 'justify', fontWeight?: string; }) => void;
  onFormatAsTable: (tableData: { headers: string[], rows: string[][] }, isWide: boolean) => void;
  visualsCount: number;
  theme: any;
  slideStyle?: SlideStyle;
}

interface Message {
    role: 'user' | 'model';
    parts: { text: string }[];
}

const ChatWithAI: React.FC<ChatWithAIProps> = (props) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const { messages, input, setInput, isLoading, handleSend } = useGeminiChat(props);

  useEffect(() => {
    const textarea = textareaRef.current;
    if (textarea) {
        textarea.style.height = 'auto'; // Reset height to recalculate
        const style = window.getComputedStyle(textarea);
        
        const fontSize = parseInt(style.fontSize, 10);
        const lineHeight = style.lineHeight === 'normal' ? Math.round(fontSize * 1.2) : parseInt(style.lineHeight, 10);
        const paddingTop = parseInt(style.paddingTop, 10);
        const paddingBottom = parseInt(style.paddingBottom, 10);

        const maxHeight = (lineHeight * 5) + paddingTop + paddingBottom;
        const requiredHeight = textarea.scrollHeight;

        if (requiredHeight > maxHeight) {
            textarea.style.height = `${maxHeight}px`;
            textarea.style.overflowY = 'auto';
        } else {
            textarea.style.height = `${requiredHeight}px`;
            textarea.style.overflowY = 'hidden';
        }
    }
  }, [input]);

  useEffect(() => {
    if (chatContainerRef.current) {
        chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full text-left p-3 bg-slate-700 hover:bg-slate-800 text-white rounded-t-lg font-semibold flex items-center space-x-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path></svg>
        <span>Chat with AI to Edit Slide Content</span>
      </button>
    );
  }

  return (
    <div className="border dark:border-slate-700 rounded-lg shadow-md bg-white dark:bg-slate-800">
      <div className="p-3 bg-slate-100 dark:bg-slate-700 rounded-t-lg flex justify-between items-center cursor-pointer" onClick={() => setIsOpen(false)}>
        <h4 className="font-semibold text-slate-700 dark:text-slate-200">AI Content Editor</h4>
        <button className="text-slate-500 hover:text-slate-800 dark:hover:text-white">&times;</button>
      </div>
      <div ref={chatContainerRef} className="p-4 h-48 overflow-y-auto bg-slate-50 dark:bg-slate-900">
        <div className="space-y-4">
            {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md px-3 py-2 rounded-xl ${msg.role === 'user' ? 'bg-sky-500 text-white' : 'bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100'}`}>
                        <p className="text-sm" style={{ whiteSpace: 'pre-wrap' }}>{msg.parts[0].text}</p>
                    </div>
                </div>
            ))}
            {isLoading && <div className="flex justify-start"><div className="px-3 py-2 rounded-xl bg-slate-200 text-slate-800 dark:bg-slate-600 dark:text-slate-100">...</div></div>}
        </div>
      </div>
      <div className="p-2 border-t dark:border-slate-700 flex items-end space-x-2">
        <textarea
          ref={textareaRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
              }
          }}
          placeholder={props.highlightMask ? "Describe the change for the highlighted area..." : "e.g., 'Make background light yellow' or 'Put this in a table'"}
          className="flex-grow px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-sky-500 focus:border-sky-500 text-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
          rows={1}
          style={{ resize: 'none' }}
          disabled={isLoading}
        />
        <button onClick={handleSend} disabled={isLoading || !input.trim()} className="px-4 py-2 bg-sky-600 text-white rounded-md text-sm font-semibold disabled:bg-slate-400 flex-shrink-0">
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatWithAI;