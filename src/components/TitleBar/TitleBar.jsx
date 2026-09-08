import React, { useState, useRef, useEffect } from 'react';
import {
  FileText, FilePlus, Download, FileDown, FileCode, FileType,
  ChevronDown, Maximize, Minimize, Eye, EyeOff,
  PanelRight, PanelRightClose, Keyboard, Search,
} from 'lucide-react';
import './TitleBar.css';

export default function TitleBar({
  filename, onFilenameChange,
  onNewFile, onExportPDF, onExportHTML, onExportTXT, onExportMD, onImportHTML,
  isFullscreen, onToggleFullscreen,
  focusMode, onToggleFocusMode,
  sidebarOpen, onToggleSidebar,
  onShowShortcuts, onShowFindReplace,
}) {
  const [showFileMenu, setShowFileMenu] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const inputRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing]);

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setShowFileMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.html,.htm,.txt,.md';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          if (onImportHTML) onImportHTML(ev.target.result, file.name);
        };
        reader.readAsText(file);
      }
    };
    input.click();
    setShowFileMenu(false);
  };

  return (
    <div className="titlebar">
      <div className="titlebar-left">
        <div className="titlebar-brand">
          <div className="brand-icon">A</div>
          <span className="brand-name">Apex</span>
        </div>

        {/* File Menu */}
        <div className="titlebar-menu-container" ref={menuRef}>
          <button
            className="titlebar-menu-btn"
            onClick={() => setShowFileMenu(!showFileMenu)}
          >
            File <ChevronDown size={13} />
          </button>
          {showFileMenu && (
            <div className="dropdown-menu titlebar-dropdown">
              <button className="dropdown-item" onClick={() => { onNewFile(); setShowFileMenu(false); }}>
                <FilePlus size={15} /> New Document
              </button>
              <button className="dropdown-item" onClick={handleImport}>
                <FileText size={15} /> Import File...
              </button>
              <div className="dropdown-divider" />
              <button className="dropdown-item" onClick={() => { onExportPDF(); setShowFileMenu(false); }}>
                <Download size={15} /> Export as PDF
              </button>
              <button className="dropdown-item" onClick={() => { onExportHTML(); setShowFileMenu(false); }}>
                <FileCode size={15} /> Export as HTML
              </button>
              <button className="dropdown-item" onClick={() => { onExportTXT(); setShowFileMenu(false); }}>
                <FileType size={15} /> Export as Text
              </button>
              <button className="dropdown-item" onClick={() => { onExportMD(); setShowFileMenu(false); }}>
                <FileDown size={15} /> Export as Markdown
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Document Name */}
      <div className="titlebar-center">
        {isEditing ? (
          <input
            ref={inputRef}
            className="titlebar-filename-input"
            value={filename}
            onChange={(e) => onFilenameChange(e.target.value)}
            onBlur={() => setIsEditing(false)}
            onKeyDown={(e) => { if (e.key === 'Enter') setIsEditing(false); }}
          />
        ) : (
          <button
            className="titlebar-filename"
            onClick={() => setIsEditing(true)}
            title="Click to rename"
          >
            <FileText size={15} />
            <span>{filename || 'Untitled'}</span>
          </button>
        )}
      </div>

      {/* Right controls */}
      <div className="titlebar-right">
        <button
          className="titlebar-action-btn"
          onClick={onShowFindReplace}
          data-tooltip="Find & Replace (Ctrl+H)"
        >
          <Search size={16} />
        </button>
        <button
          className="titlebar-action-btn"
          onClick={onShowShortcuts}
          data-tooltip="Shortcuts (Ctrl+/)"
        >
          <Keyboard size={16} />
        </button>
        <button
          className={`titlebar-action-btn ${focusMode ? 'active' : ''}`}
          onClick={onToggleFocusMode}
          data-tooltip="Focus Mode"
        >
          {focusMode ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
        <button
          className={`titlebar-action-btn ${sidebarOpen ? 'active' : ''}`}
          onClick={onToggleSidebar}
          data-tooltip="Toggle Sidebar"
        >
          {sidebarOpen ? <PanelRightClose size={16} /> : <PanelRight size={16} />}
        </button>
        <button
          className="titlebar-action-btn"
          onClick={onToggleFullscreen}
          data-tooltip={isFullscreen ? 'Exit Fullscreen (F11)' : 'Fullscreen (F11)'}
        >
          {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
        </button>
      </div>
    </div>
  );
}
