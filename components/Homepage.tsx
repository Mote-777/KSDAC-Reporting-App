import React, { useState, useEffect } from 'react';
import { HelpIcon } from './icons/EditorIcons';

interface HomepageProps {
  onStart: () => void;
  justLoggedOut: boolean;
}

const Homepage: React.FC<HomepageProps> = ({ onStart, justLoggedOut }) => {
  const [isHelpVisible, setIsHelpVisible] = useState(false);
  const [isBubbleDismissed, setIsBubbleDismissed] = useState(justLoggedOut);
  const [animationState, setAnimationState] = useState<'initial' | 'contentVisible' | 'bubbleVisible'>(
    justLoggedOut ? 'bubbleVisible' : 'initial'
  );

  useEffect(() => {
    if (justLoggedOut) return; // Skip animations if we just logged out.

    const contentTimer = setTimeout(() => {
      setAnimationState('contentVisible');
    }, 500);

    const bubbleTimer = setTimeout(() => {
      setAnimationState('bubbleVisible');
    }, 2000); // Content animation takes 1s, wait another 0.5s

    return () => {
      clearTimeout(contentTimer);
      clearTimeout(bubbleTimer);
    };
  }, [justLoggedOut]);

  const handleHelpClick = () => {
    setIsHelpVisible(true);
    setIsBubbleDismissed(true);
  };

  const helpContent = [
    'After clicking "Get Started", it will take you to a sign up/sign in window. Enter your email and password to sign up/sign in. After verification, come back to the sign up/Sign in page and manually refresh the page to go into the report screen. Once there, scroll to top of the screen and click the template drop down menu to select your department to start filling in your report.',
    'The forms are already pre-filled to assist you. Click on each input field under each section to fill in your data.',
    'Click "Edit Template" to:; rename any header or field; delete or clone section; add new fields',
    'After filling your data, click the PDF/PPT preview to prepare files for export.',
    'Inside PDF preview, choose your desired color theme and image frame to prepare files for export. Once satisfied then click Generate PDF.',
    'Inside PPT preview, choose your desired colored theme, image frame and AI Visual Styles and Branding for each slide.',
    'Click "Generate with AI" to generate a graphic for each slide. The generated graphic will reflect the theme on the content of the slide.',
    'Click "Regenerate" to get a different image, but with the same theme.',
    'In the "Chat With AI" option, select this option to:;further edit the generated image e.g. instruct the AI to add a sunset or remove a text or change the color of the font or create a 2D or 3D chart/graph. (you can instruct the AI to further modify or enhance the graph);generate an image in the background slide;when satisfied, click "Generate Power Point".',
    'For photo uploads, try upload in landscape view for neat results',
    'Your saved reporting zip file will be saved to your device. Store in a convenient location. Click the load button to load your previous zip files and it will show your previous saved reports. Your recent saves will show in the app. Always save your working progress before leaving the app.',
    'More advance options coming soon.'
  ];
  
  return (
    <div className="relative bg-slate-900 h-screen text-white overflow-hidden">
        <div className="absolute top-4 right-4 z-20">
            <div className={`absolute top-2 right-full mr-2 w-max transition-opacity duration-700 ease-out ${animationState === 'bubbleVisible' && !isBubbleDismissed ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
                <div className="bg-sky-500 text-white text-sm font-semibold px-4 py-2 rounded-lg shadow-lg relative">
                    Hi beloved, read here first to begin
                    <svg className="absolute text-sky-500 h-3 w-3 left-full top-1/2 -translate-y-1/2" viewBox="0 0 10 10">
                        <polygon className="fill-current" points="0,0 10,5 0,10" />
                    </svg>
                </div>
            </div>
            <button
                onClick={handleHelpClick}
                className="relative p-2 rounded-full text-white/70 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Help"
                title="Help"
            >
                <HelpIcon />
            </button>
        </div>

        {isHelpVisible && (
            <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm" onClick={() => setIsHelpVisible(false)}>
                <div className="bg-white dark:bg-slate-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto text-slate-800 dark:text-slate-200" onClick={e => e.stopPropagation()}>
                    <div className="p-6 border-b dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm">
                        <h2 className="text-xl font-bold">How to Use the App</h2>
                        <button onClick={() => setIsHelpVisible(false)} className="text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white text-2xl font-light">&times;</button>
                    </div>
                    <div className="p-6">
                         <ol className="list-decimal list-inside space-y-4 text-slate-600 dark:text-slate-300">
                            {helpContent.map((item, index) => {
                                const parts = item.split(';');
                                const mainText = parts[0];
                                const subItems = parts.slice(1);

                                const renderWithBold = (text: string) => {
                                    return text.split(/(".*?")/g).map((part, i) => 
                                        part.startsWith('"') ? <strong key={i} className="text-sky-600 dark:text-sky-400 font-semibold">{part}</strong> : part
                                    );
                                };

                                return (
                                <li key={index}>
                                    {renderWithBold(mainText)}
                                    {subItems.length > 0 && (
                                    <ul className="list-disc list-inside ml-6 mt-2 space-y-1">
                                        {subItems.map((subItem, subIndex) => (
                                        <li key={subIndex}>{renderWithBold(subItem.trim())}</li>
                                        ))}
                                    </ul>
                                    )}
                                </li>
                                );
                            })}
                        </ol>
                        <p className="italic mt-6 text-center text-sm text-slate-500 dark:text-slate-400">
                            This app is in its Beta version (testing phase).
                        </p>
                    </div>
                </div>
            </div>
        )}

      <div className={`relative z-10 flex flex-col items-center justify-center h-full text-center px-4 transition-all duration-1000 ease-out ${animationState === 'initial' ? 'opacity-0 translate-y-5' : 'opacity-100 translate-y-0'}`}>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 text-shadow-lg">
          KSDAC Quarterly Reports
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-slate-300 dark:text-slate-300 mb-8">
          Effortlessly create, customize, and generate professional PowerPoint presentations and neat PDF documents for your Quarterly Report.
        </p>
        <button
          onClick={onStart}
          className="bg-sky-500 hover:bg-sky-600 text-white font-bold py-3 px-8 rounded-full text-lg transition duration-300 ease-in-out transform hover:scale-105"
        >
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Homepage;