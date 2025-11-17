import React, { useState, useEffect } from 'react';
import { getSetting, setSetting } from '../utils/storage';

interface SettingsPageProps {
    onBack: () => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ onBack }) => {
    const [directoryHandle, setDirectoryHandle] = useState<FileSystemDirectoryHandle | null>(null);
    const [directoryName, setDirectoryName] = useState('');
    const [imageModel, setImageModel] = useState(localStorage.getItem('imageModel') || 'gemini-2.5-flash-image');
    const [customApiKey, setCustomApiKey] = useState(localStorage.getItem('customApiKey') || '');
    const [apiKeyInput, setApiKeyInput] = useState(localStorage.getItem('customApiKey') || '');
    const [isApiSupported, setIsApiSupported] = useState(false);
    const [pptAspectRatio, setPptAspectRatio] = useState(localStorage.getItem('pptAspectRatio') || '16:9');

    useEffect(() => {
        setIsApiSupported('showDirectoryPicker' in window);
        const loadHandle = async () => {
            try {
                const handle = await getSetting<FileSystemDirectoryHandle>('directoryHandle');
                if (handle) {
                    // FIX: Cast handle to 'any' to access 'queryPermission' which may not be in the default TS DOM library.
                    if (await (handle as any).queryPermission({ mode: 'readwrite' }) === 'granted') {
                        setDirectoryHandle(handle);
                        setDirectoryName(handle.name);
                    }
                }
            } catch (e) {
                console.error("Error loading directory handle:", e);
            }
        };
        loadHandle();
    }, []);

    const handleSelectFolder = async () => {
        try {
            const handle = await (window as any).showDirectoryPicker();
            await setSetting('directoryHandle', handle);
            setDirectoryHandle(handle);
            setDirectoryName(handle.name);
            alert(`Selected folder: "${handle.name}". Exports will now be saved here.`);
        } catch (err) {
            console.error('Error selecting folder:', err);
        }
    };

    const handleClearFolder = async () => {
        await setSetting('directoryHandle', null);
        setDirectoryHandle(null);
        setDirectoryName('');
    };

    const handleModelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newModel = e.target.value;
        localStorage.setItem('imageModel', newModel);
        setImageModel(newModel);
    };
    
    const handleSaveApiKey = () => {
        localStorage.setItem('customApiKey', apiKeyInput);
        setCustomApiKey(apiKeyInput);
        alert('Custom API Key saved. The app will now use this key for AI features.');
        // This is important to force the geminiService to re-initialize its client.
        window.location.reload(); 
    };

    const handleClearApiKey = () => {
        localStorage.removeItem('customApiKey');
        setCustomApiKey('');
        setApiKeyInput('');
        alert('Custom API Key cleared. The app will revert to the default key.');
        window.location.reload();
    };
    
    const handlePptRatioChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newRatio = e.target.value;
        localStorage.setItem('pptAspectRatio', newRatio);
        setPptAspectRatio(newRatio);
    };

    const modelOptions = [
        { value: 'gemini-2.5-flash-image', label: 'Gemini 2.5 Flash Image (General Purpose)' },
        { value: 'imagen-4.0-ultra-generate-001', label: 'Imagen 4 Ultra (Highest Quality)' },
        { value: 'imagen-4.0-generate-001', label: 'Imagen 4 (High Quality)' },
        { value: 'imagen-4.0-fast-generate-001', label: 'Imagen 4 Fast (Quick)' },
    ];

    return (
        <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100">Settings</h1>
                 <button onClick={onBack} className="bg-slate-200 text-slate-800 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 font-semibold py-2 px-4 rounded-lg transition-colors">
                    Back to Form
                </button>
            </div>

            <div className="space-y-8">
                {/* Export Location Setting */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Export Location</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Choose a default folder to save your exported PDF and PowerPoint files. This feature requires a modern browser.</p>
                    {isApiSupported ? (
                        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                            <button onClick={handleSelectFolder} className="bg-sky-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-sky-700 transition-colors">
                                Select Default Folder
                            </button>
                            {directoryName && (
                                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-700 p-2 rounded-md">
                                    <span className="text-sm text-slate-600 dark:text-slate-300">Current: <strong className="font-mono">{directoryName}</strong></span>
                                    <button onClick={handleClearFolder} className="text-red-500 hover:text-red-700 text-xs font-bold" title="Clear selection">Clear</button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <p className="text-sm text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/50 p-3 rounded-md">Your browser does not support the File System Access API, so you will be prompted to choose a location each time you save.</p>
                    )}
                </div>
                
                {/* PowerPoint Aspect Ratio Setting */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">PowerPoint Aspect Ratio</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Select the aspect ratio for exported presentations. This also affects the aspect ratio of "Full Detail" AI images.</p>
                    <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                        {[{value: '16:9', label: '16:9 (Widescreen)'}, {value: '4:3', label: '4:3 (Standard)'}, {value: '1:1', label: '1:1 (Square)'}].map(ratio => (
                            <label key={ratio.value} className="flex items-center space-x-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="pptAspectRatio"
                                    value={ratio.value}
                                    checked={pptAspectRatio === ratio.value}
                                    onChange={handlePptRatioChange}
                                    className="h-4 w-4 text-sky-600 border-gray-300 focus:ring-sky-500 dark:bg-slate-900 dark:border-slate-600"
                                />
                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{ratio.label}</span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* AI Model Setting */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">AI Image Generation Model</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Select the AI model for generating new images. If you hit usage limits on one model, you can switch to another.</p>
                    <select
                        value={imageModel}
                        onChange={handleModelChange}
                        className="block w-full max-w-sm pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-sky-500 focus:border-sky-500 sm:text-sm rounded-md shadow-sm dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    >
                        {modelOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                    </select>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">
                        Note: 'Full Detail' AI image generation aspect ratios are only supported by Imagen models.
                    </p>
                </div>
                
                {/* Custom API Key Setting */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100 mb-2">Custom Google AI API Key</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">If the default API key runs out of quota, you can provide your own to continue using AI features. Get a key from <a href="https://aistudio.google.com/keys" target="_blank" rel="noopener noreferrer" className="text-sky-500 hover:underline">Google AI Studio</a>.</p>
                    <div className="space-y-4">
                        <input
                            type="password"
                            value={apiKeyInput}
                            onChange={(e) => setApiKeyInput(e.target.value)}
                            placeholder="Enter your Google AI API Key"
                            className="w-full max-w-md px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 text-slate-900 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white"
                        />
                        <div className="flex items-center gap-4">
                            <button onClick={handleSaveApiKey} className="bg-green-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                                Save Key
                            </button>
                            {customApiKey && (
                                <button onClick={handleClearApiKey} className="text-sm text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
                                    Clear and Use Default
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;