import React, { useState, useRef, useCallback, useEffect } from 'react';
import TitleBar from './components/TitleBar/TitleBar';
import Editor from './components/Editor/Editor';
import Sidebar from './components/Sidebar/Sidebar';
import StatusBar from './components/StatusBar/StatusBar';
import FindReplace from './components/Modals/FindReplace';
import ShortcutsModal from './components/Modals/ShortcutsModal';
import SlashCommand from './components/Editor/SlashCommand';
import { useAutoSave } from './hooks/useAutoSave';
import { useDocumentStats } from './hooks/useDocumentStats';
import { useVersionHistory } from './hooks/useVersionHistory';
import { exportAsPDF, exportAsHTML, exportAsTXT, exportAsMarkdown } from './utils/exporters';
import { STORAGE_KEYS } from './utils/constants';

export default function App() {
  const [editor, setEditor] = useState(null);
  const [filename, setFilename] = useState(() =>
    localStorage.getItem(STORAGE_KEYS.FILENAME) || 'Untitled Document'
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [slashOpen, setSlashOpen] = useState(false);
  const [slashPosition, setSlashPosition] = useState({ top: 0, left: 0 });

  const editorRef = useRef(null);
  const appRef = useRef(null);

  /* Hooks */
  const { saveNow, isDirty, lastSaveTime, getSavedFilename } = useAutoSave(editor, filename);
  const stats = useDocumentStats(editor);
  const { versions, saveVersion, restoreVersion, deleteVersion } = useVersionHistory(editor);

  /* Editor ready callback */
  const handleEditorReady = useCallback((ed) => {
    setEditor(ed);
  }, []);

  /* Slash command detection */
  useEffect(() => {
    if (!editor) return;

    const handleUpdate = ({ editor: ed }) => {
      const { selection } = ed.state;
      const { $from } = selection;
      const textBefore = $from.parent.textContent.slice(0, $from.parentOffset);

      if (textBefore.endsWith('/') && (textBefore.length === 1 || textBefore.endsWith(' /'))) {
        // Get cursor position on screen
        const coords = ed.view.coordsAtPos(selection.from);
        setSlashPosition({
          top: coords.bottom + 4,
          left: coords.left,
        });
        setSlashOpen(true);
      } else if (slashOpen && !textBefore.includes('/')) {
        setSlashOpen(false);
      }
    };

    editor.on('update', handleUpdate);
    return () => editor.off('update', handleUpdate);
  }, [editor, slashOpen]);

  /* Global keyboard shortcuts */
  useEffect(() => {
    const handleKeyDown = (e) => {
      /* Ctrl+S — Save */
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        saveNow();
      }
      /* Ctrl+H — Find & Replace */
      if ((e.ctrlKey || e.metaKey) && e.key === 'h') {
        e.preventDefault();
        setShowFindReplace(prev => !prev);
      }
      /* Ctrl+/ — Shortcuts */
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        setShowShortcuts(prev => !prev);
      }
      /* F11 — Fullscreen */
      if (e.key === 'F11') {
        e.preventDefault();
        toggleFullscreen();
      }
      /* Escape — Close panels */
      if (e.key === 'Escape') {
        setSlashOpen(false);
        if (showFindReplace) setShowFindReplace(false);
        if (showShortcuts) setShowShortcuts(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [saveNow, showFindReplace, showShortcuts]);

  /* Fullscreen */
  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen?.();
      setIsFullscreen(false);
    }
  }, []);

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', handler);
    return () => document.removeEventListener('fullscreenchange', handler);
  }, []);

  /* File operations */
  const handleNewFile = useCallback(() => {
    if (editor) {
      const confirmed = window.confirm('Create a new document? Unsaved changes will be lost.');
      if (confirmed) {
        editor.commands.clearContent();
        setFilename('Untitled Document');
        localStorage.removeItem(STORAGE_KEYS.CONTENT);
      }
    }
  }, [editor]);

  const handleExportPDF = useCallback(() => {
    if (editor) {
      const el = editor.view.dom;
      exportAsPDF(el, filename);
    }
  }, [editor, filename]);

  const handleExportHTML = useCallback(() => {
    if (editor) {
      exportAsHTML(editor.getHTML(), filename);
    }
  }, [editor, filename]);

  const handleExportTXT = useCallback(() => {
    if (editor) {
      exportAsTXT(editor.state.doc.textContent, filename);
    }
  }, [editor, filename]);

  const handleExportMD = useCallback(() => {
    if (editor) {
      exportAsMarkdown(editor.getHTML(), filename);
    }
  }, [editor, filename]);

  const handleImportHTML = useCallback((content, importedName) => {
    if (editor) {
      editor.commands.setContent(content);
      if (importedName) {
        const name = importedName.replace(/\.[^.]+$/, '');
        setFilename(name);
      }
    }
  }, [editor]);

  return (
    <div className={`app ${isFullscreen ? 'app-fullscreen' : ''}`} ref={appRef}>
      <TitleBar
        filename={filename}
        onFilenameChange={setFilename}
        onNewFile={handleNewFile}
        onExportPDF={handleExportPDF}
        onExportHTML={handleExportHTML}
        onExportTXT={handleExportTXT}
        onExportMD={handleExportMD}
        onImportHTML={handleImportHTML}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        focusMode={focusMode}
        onToggleFocusMode={() => setFocusMode(!focusMode)}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        onShowShortcuts={() => setShowShortcuts(true)}
        onShowFindReplace={() => setShowFindReplace(prev => !prev)}
      />

      <div className="app-body">
        <div className="app-editor-area">
          {showFindReplace && editor && (
            <FindReplace
              editor={editor}
              isOpen={showFindReplace}
              onClose={() => setShowFindReplace(false)}
            />
          )}
          <Editor
            ref={editorRef}
            onEditorReady={handleEditorReady}
            focusMode={focusMode}
          />
          {slashOpen && editor && (
            <SlashCommand
              editor={editor}
              isOpen={slashOpen}
              onClose={() => setSlashOpen(false)}
              position={slashPosition}
            />
          )}
        </div>

        {sidebarOpen && editor && (
          <Sidebar
            editor={editor}
            versions={versions}
            onSaveVersion={saveVersion}
            onRestoreVersion={restoreVersion}
            onDeleteVersion={deleteVersion}
            stats={stats}
          />
        )}
      </div>

      <StatusBar
        stats={stats}
        lastSaveTime={lastSaveTime}
        isDirty={isDirty}
      />

      <ShortcutsModal
        isOpen={showShortcuts}
        onClose={() => setShowShortcuts(false)}
      />
    </div>
  );
}
