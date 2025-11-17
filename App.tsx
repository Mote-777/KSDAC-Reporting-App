import React, { useState, useCallback, useEffect } from 'react';
import TemplateForm from './components/TemplateForm';
import PresentationPreview from './components/PresentationPreview';
import PdfPreview from './components/PdfPreview';
import { Template, ChartData, RecentReport, SlideStyle, PdfPreviewState, FieldType } from './types';
import { COLOR_THEMES, PDF_COLOR_THEMES, FRAME_STYLES, BRANDING_OPTIONS } from './constants';
import { TEMPLATES } from './templates';
import { Header } from './components/Header';
import { useTemplateData } from './hooks/useTemplateData';
import TemplateSelector from './components/TemplateSelector';
import SaveLoadManager from './components/SaveLoadManager';
import { exportToZip, importFromZip } from './services/zipService';
import { addRecentReport, getRecentReport, getRecentReports } from './utils/storage';
import { useHistoryState } from './hooks/useHistoryState';
import { UndoRedoControls } from './components/UndoRedoControls';
import Homepage from './components/Homepage';
import LoadingOverlay from './components/LoadingOverlay';
import AuthScreen from './components/AuthScreen';
import { auth, onAuthStateChanged, signOut } from './firebase';
import { User } from 'firebase/auth';
import Modal from './components/Modal';
import VerifyEmailScreen from './components/VerifyEmailScreen';
import SettingsPage from './components/SettingsPage';

declare var saveAs: any;

export interface PreviewState {
  aiGeneratedImages: Record<string, string>;
  aiGeneratedCharts: Record<string, { data: string; config: ChartData }>;
  editedImages: Record<string, string>;
  activeTheme: any;
  slideSettings: Record<string, { frameId: string; frameThickness: number }>;
  slideStyles: Record<string, SlideStyle>;
  isFullDetail: boolean;
  activeBranding: string;
  generateFromSummary: boolean;
}

// This component is responsible for rendering the correct view based on the app's state.
// It centralizes the layout logic that was previously in the main App component's render method.
const MainView: React.FC<{
  view: 'form' | 'preview' | 'pdf-preview';
  templateData: Template;
  // Form props
  selectedTemplateId: string; onTemplateChange: (id: string) => void;
  onExport: () => void; onImport: (file: File) => void; onNewReport: () => void;
  recentReports: RecentReport[]; onLoadRecent: (id: string) => void;
  updateField: (sectionId: string, fieldId: string, value: any) => void;
  updateFieldLabel: (sectionId: string, fieldId: string, label: string) => void;
  updateFieldNotes: (sectionId: string, fieldId: string, notes: string) => void;
  updateSectionTitle: (sectionId: string, title: string) => void;
  addField: (sectionId: string, fieldType: FieldType) => void;
  removeField: (sectionId: string, fieldId: string) => void;
  addSection: () => void; cloneSection: (sectionId: string) => void; removeSection: (sectionId: string) => void;
  handlePreview: () => void; handlePdfPreview: () => void;
  undoTemplateChange: () => void; redoTemplateChange: () => void;
  canUndoTemplateChange: boolean; canRedoTemplateChange: boolean;
  // Preview props
  onBack: () => void; previewState: PreviewState;
  setPreviewState: (state: PreviewState | ((prevState: PreviewState) => PreviewState)) => void;
  setLoadingState: (state: { isLoading: boolean; message: string; }) => void;
  undoPreviewChange: () => void; redoPreviewChange: () => void;
  canUndoPreview: boolean; canRedoPreview: boolean;
  // PDF Preview props
  pdfPreviewState: PdfPreviewState;
  setPdfPreviewState: (state: PdfPreviewState | ((prevState: PdfPreviewState) => PdfPreviewState)) => void;
  undoPdfPreviewChange: () => void; redoPdfPreviewChange: () => void;
  canUndoPdfPreview: boolean; canRedoPdfPreview: boolean;
}> = (props) => {
    switch (props.view) {
        case 'form':
            return (
                <>
                    <TemplateSelector selectedTemplateId={props.selectedTemplateId} onTemplateChange={props.onTemplateChange} />
                    <SaveLoadManager onExport={props.onExport} onImport={props.onImport} onNewReport={props.onNewReport} recentReports={props.recentReports} onLoadRecent={props.onLoadRecent} />
                    <TemplateForm
                        template={props.templateData}
                        onUpdateField={props.updateField}
                        onUpdateFieldLabel={props.updateFieldLabel}
                        onUpdateFieldNotes={props.updateFieldNotes}
                        onUpdateSectionTitle={props.updateSectionTitle}
                        onAddField={props.addField}
                        onRemoveField={props.removeField}
                        onAddSection={props.addSection}
                        onCloneSection={props.cloneSection}
                        onRemoveSection={props.removeSection}
                    />
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
                        <button onClick={props.handlePreview} className="bg-sky-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-sky-700 transition-colors duration-300 shadow-lg">
                            Generate Presentation Preview
                        </button>
                        <button onClick={props.handlePdfPreview} className="bg-teal-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-teal-700 transition-colors duration-300 shadow-lg">
                            Generate PDF Preview
                        </button>
                    </div>
                    <UndoRedoControls onUndo={props.undoTemplateChange} onRedo={props.redoTemplateChange} canUndo={props.canUndoTemplateChange} canRedo={props.canRedoTemplateChange} />
                </>
            );
        case 'preview':
            return (
                <>
                    <PresentationPreview templateData={props.templateData} onBack={props.onBack} previewState={props.previewState} setPreviewState={props.setPreviewState} setLoadingState={props.setLoadingState} />
                    <UndoRedoControls onUndo={props.undoPreviewChange} onRedo={props.redoPreviewChange} canUndo={props.canUndoPreview} canRedo={props.canRedoPreview} />
                </>
            );
        case 'pdf-preview':
            return (
                <>
                    <PdfPreview templateData={props.templateData} onBack={props.onBack} previewState={props.previewState} pdfPreviewState={props.pdfPreviewState} setPdfPreviewState={props.setPdfPreviewState} setLoadingState={props.setLoadingState} />
                    <UndoRedoControls onUndo={props.undoPdfPreviewChange} onRedo={props.redoPdfPreviewChange} canUndo={props.canUndoPdfPreview} canRedo={props.canRedoPdfPreview} />
                </>
            );
        default:
            return null;
    }
};

const defaultPreviewState: PreviewState = {
    aiGeneratedImages: {},
    aiGeneratedCharts: {},
    editedImages: {},
    activeTheme: COLOR_THEMES[0],
    slideSettings: {},
    slideStyles: {},
    isFullDetail: false,
    activeBranding: BRANDING_OPTIONS['🏢 Business & Professional'][0],
    generateFromSummary: false,
};


export default function App() {
  const [view, setView] = useState<'homepage' | 'auth' | 'form' | 'preview' | 'pdf-preview' | 'settings'>('homepage');
  const [selectedTemplateId, setSelectedTemplateId] = useState<string>(TEMPLATES[0].id);
  const [recentReports, setRecentReports] = useState<RecentReport[]>([]);
  const [loadingState, setLoadingState] = useState({ isLoading: false, message: '' });
  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [justLoggedOut, setJustLoggedOut] = useState(false);
  const [modalState, setModalState] = useState<{isOpen: boolean; type: 'confirmNewReport' | 'alertNewReport' | null}>({isOpen: false, type: null});

  const { 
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
    setTemplateData,
    resetTemplateData,
    undoTemplateChange,
    redoTemplateChange,
    canUndoTemplateChange,
    canRedoTemplateChange,
  } = useTemplateData(selectedTemplateId);

  const {
    state: previewState,
    setState: setPreviewState,
    undo: undoPreviewChange,
    redo: redoPreviewChange,
    canUndo: canUndoPreview,
    canRedo: canRedoPreview,
    resetHistory: resetPreviewHistory,
  } = useHistoryState<PreviewState>(defaultPreviewState);

  const {
    state: pdfPreviewState,
    setState: setPdfPreviewState,
    undo: undoPdfPreviewChange,
    redo: redoPdfPreviewChange,
    canUndo: canUndoPdfPreview,
    canRedo: canRedoPdfPreview,
    resetHistory: resetPdfPreviewHistory,
  } = useHistoryState<PdfPreviewState>({
    activeTheme: PDF_COLOR_THEMES[0],
    activeFrameId: FRAME_STYLES[0].id,
    frameThickness: 2,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
        setUser(currentUser);
        setIsAuthLoading(false);
    });
    return () => unsubscribe(); // Cleanup subscription on unmount
  }, []);

  useEffect(() => {
    const fetchRecentReports = async () => {
      try {
        const reports = await getRecentReports();
        setRecentReports(reports);
      } catch (error) {
        console.error("Failed to load recent reports:", error);
      }
    };
    fetchRecentReports();
  }, []);

  const handleTemplateChange = useCallback((id: string) => {
    setSelectedTemplateId(id);
    resetTemplateData(id);
    resetPreviewHistory(defaultPreviewState);
    resetPdfPreviewHistory({
        activeTheme: PDF_COLOR_THEMES[0],
        activeFrameId: FRAME_STYLES[0].id,
        frameThickness: 2,
    });
  }, [resetTemplateData, resetPreviewHistory, resetPdfPreviewHistory]);

  const executeNewReport = useCallback(() => {
    resetTemplateData(selectedTemplateId);
    resetPreviewHistory(defaultPreviewState);
    resetPdfPreviewHistory({
        activeTheme: PDF_COLOR_THEMES[0],
        activeFrameId: FRAME_STYLES[0].id,
        frameThickness: 2,
    });
    setModalState({ isOpen: true, type: 'alertNewReport' });
  }, [selectedTemplateId, resetTemplateData, resetPreviewHistory, resetPdfPreviewHistory]);

  const handleNewReport = useCallback(() => {
    setModalState({ isOpen: true, type: 'confirmNewReport' });
  }, []);

  const handleGoHome = useCallback(() => {
    setView(user ? 'form' : 'homepage');
  }, [user]);

  const handleGoToSettings = useCallback(() => {
      setView('settings');
  }, []);
  
  const handlePreview = () => {
    setView('preview');
  };

  const handlePdfPreview = () => {
    setView('pdf-preview');
  };

  const handleBackToForm = () => {
    setView('form');
  };

  const handleSignOut = async () => {
      try {
          await signOut(auth);
          setJustLoggedOut(true);
          setView('homepage'); // Redirect to homepage on sign out
      } catch (error) {
          console.error("Sign out failed:", error);
          alert("Failed to sign out. Please try again.");
      }
  };

  const triggerDownload = async (blob: Blob, fileName: string) => {
    if ('showSaveFilePicker' in window && self === top) {
        try {
            const handle = await (window as any).showSaveFilePicker({
                suggestedName: fileName,
                types: [{
                    description: 'ZIP Files',
                    accept: { 'application/zip': ['.zip'] },
                }],
            });
            const writable = await handle.createWritable();
            await writable.write(blob);
            await writable.close();
        } catch (err: any) {
            if (err.name !== 'AbortError') {
                console.error('Error saving file:', err);
                saveAs(blob, fileName);
            }
        }
    } else {
        saveAs(blob, fileName);
    }
  };
  
  const handleExport = useCallback(async () => {
    if (!templateData) return;
    setLoadingState({ isLoading: true, message: 'Exporting your report...' });
    try {
      const { aiGeneratedImages, aiGeneratedCharts, editedImages } = previewState;
      const allAiVisuals = { ...aiGeneratedImages };
      for(const slideId in aiGeneratedCharts) {
          allAiVisuals[slideId] = aiGeneratedCharts[slideId].data;
      }
      const { zipBlob, defaultFileName } = await exportToZip(templateData, allAiVisuals, editedImages);

      // Save to recent reports in IndexedDB
      const reportRecord = {
          id: `report-${Date.now()}`,
          name: defaultFileName,
          timestamp: Date.now(),
          blob: zipBlob
      };
      await addRecentReport(reportRecord);

      // Update state to reflect new saved report
      const updatedRecents = await getRecentReports();
      setRecentReports(updatedRecents);
      
      // Trigger download for the user
      await triggerDownload(zipBlob, defaultFileName);
    } catch (error) {
      console.error("Export failed:", error);
      alert("Failed to export the report. Please try again.");
    } finally {
      setLoadingState({ isLoading: false, message: '' });
    }
  }, [templateData, previewState]);

  const handleImport = useCallback(async (file: File) => {
    try {
      const { templateData: importedData, aiImages, editedImages: importedEditedImages } = await importFromZip(file);
      const matchingTemplate = TEMPLATES.find(t => t.id === importedData.id);
      if(!matchingTemplate) {
        alert("This report file is for a different template type and cannot be loaded.");
        return;
      }
      setSelectedTemplateId(importedData.id);
      setTemplateData(importedData);
      
      const importedCharts: Record<string, { data: string, config: ChartData }> = {};
      const importedImages: Record<string, string> = {};
      
      for(const slideId in aiImages) {
        importedImages[slideId] = aiImages[slideId];
      }
      
      resetPreviewHistory({
          ...defaultPreviewState,
          aiGeneratedImages: importedImages,
          aiGeneratedCharts: importedCharts,
          editedImages: importedEditedImages,
      });

      alert("Report loaded successfully! You can now view the presentation preview.");
      setView('form');

    } catch (error) {
      console.error("Import failed:", error);
      alert("Failed to import the report. The file may be invalid or corrupted.");
    }
  }, [setTemplateData, resetPreviewHistory]);

  const handleLoadRecent = useCallback(async (reportId: string) => {
      try {
          const reportRecord = await getRecentReport(reportId);
          if (reportRecord) {
              const reportFile = new File([reportRecord.blob], reportRecord.name, { type: reportRecord.blob.type });
              await handleImport(reportFile);
          } else {
              throw new Error("Report not found in database.");
          }
      } catch(error) {
          console.error("Failed to load recent report:", error);
          alert("Could not load the selected report. It might have been cleared from your browser's storage.");
      }
  }, [handleImport]);

  if (isAuthLoading) {
    return (
        <div className="flex items-center justify-center h-screen bg-slate-100 dark:bg-slate-900">
            <div className="w-16 h-16 border-4 border-slate-300 dark:border-slate-600 border-t-sky-500 rounded-full animate-spin"></div>
        </div>
    );
  }

  if (!user) {
    if (view === 'homepage') {
        return <Homepage onStart={() => { setView('auth'); setJustLoggedOut(false); }} justLoggedOut={justLoggedOut} />;
    }
    return <AuthScreen onBack={() => setView('homepage')} />;
  }

  if (!user.emailVerified) {
    return <VerifyEmailScreen user={user} onSignOut={handleSignOut} />;
  }
  
  if (view === 'settings') {
      return (
        <div className="bg-slate-50 dark:bg-slate-900 min-h-screen font-sans">
            <Header onGoHome={handleGoHome} onSignOut={handleSignOut} isAuthenticated={!!user} userEmail={user?.email} onGoToSettings={handleGoToSettings} />
            <main className="p-4 sm:p-6 lg:p-8">
                <SettingsPage onBack={handleBackToForm} />
            </main>
        </div>
      );
  }

  if (!templateData) {
    return (
        <div className="flex items-center justify-center h-screen bg-slate-100 dark:bg-slate-900">
            <div className="text-xl text-slate-700 dark:text-slate-300">Loading template...</div>
        </div>
    );
  }

  const currentView = (view === 'homepage' || view === 'auth') ? 'form' : view;

  return (
    <div className="bg-slate-50 dark:bg-slate-900 min-h-screen font-sans">
      <Modal
        isOpen={modalState.isOpen && modalState.type === 'confirmNewReport'}
        onClose={() => setModalState({ isOpen: false, type: null })}
        onConfirm={executeNewReport}
        title="Start New Report?"
        confirmText="Yes, Start New"
        cancelText="Cancel"
        confirmButtonClass="bg-red-600 hover:bg-red-700"
      >
        <p className="text-slate-600 dark:text-slate-300">
            Are you sure you want to start a new report? This will reset the current template to its default state, overwriting any current work.
        </p>
      </Modal>
      <Modal
        isOpen={modalState.isOpen && modalState.type === 'alertNewReport'}
        onClose={() => setModalState({ isOpen: false, type: null })}
        title="New Report Started"
      >
        <p className="text-slate-600 dark:text-slate-300">
            The template has been reset to its default state.
        </p>
      </Modal>
      <LoadingOverlay isLoading={loadingState.isLoading} message={loadingState.message} />
      <Header onGoHome={handleGoHome} onSignOut={handleSignOut} isAuthenticated={!!user} userEmail={user?.email} onGoToSettings={handleGoToSettings} />
      <main className="p-4 sm:p-6 lg:p-8">
        <MainView
          view={currentView}
          templateData={templateData}
          // Form props
          selectedTemplateId={selectedTemplateId}
          onTemplateChange={handleTemplateChange}
          recentReports={recentReports}
          onExport={handleExport}
          onImport={handleImport}
          onNewReport={handleNewReport}
          onLoadRecent={handleLoadRecent}
          updateField={updateField}
          updateFieldLabel={updateFieldLabel}
          updateFieldNotes={updateFieldNotes}
          updateSectionTitle={updateSectionTitle}
          addField={addField}
          removeField={removeField}
          addSection={addSection}
          cloneSection={cloneSection}
          removeSection={removeSection}
          handlePreview={handlePreview}
          handlePdfPreview={handlePdfPreview}
          undoTemplateChange={undoTemplateChange}
          redoTemplateChange={redoTemplateChange}
          canUndoTemplateChange={canUndoTemplateChange}
          canRedoTemplateChange={canRedoTemplateChange}
          // Preview props
          onBack={handleBackToForm}
          previewState={previewState}
          setPreviewState={setPreviewState}
          setLoadingState={setLoadingState}
          undoPreviewChange={undoPreviewChange}
          redoPreviewChange={redoPreviewChange}
          canUndoPreview={canUndoPreview}
          canRedoPreview={canRedoPreview}
          // PDF Preview props
          pdfPreviewState={pdfPreviewState}
          setPdfPreviewState={setPdfPreviewState}
          undoPdfPreviewChange={undoPdfPreviewChange}
          redoPdfPreviewChange={redoPdfPreviewChange}
          canUndoPdfPreview={canUndoPdfPreview}
          canRedoPdfPreview={canRedoPdfPreview}
        />
      </main>
    </div>
  );
}
