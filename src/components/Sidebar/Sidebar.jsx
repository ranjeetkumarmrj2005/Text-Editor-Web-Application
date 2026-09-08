import React, { useState } from 'react';
import {
  Clock, Save, Trash2, RotateCcw,
  ChevronRight, FileText, Hash,
  History,
} from 'lucide-react';
import './Sidebar.css';

export default function Sidebar({ editor, versions, onSaveVersion, onRestoreVersion, onDeleteVersion, stats }) {
  const [activeTab, setActiveTab] = useState('outline');
  const [versionName, setVersionName] = useState('');

  /* Generate document outline from headings */
  const getOutline = () => {
    if (!editor) return [];
    const headings = [];
    editor.state.doc.descendants((node, pos) => {
      if (node.type.name === 'heading') {
        headings.push({
          level: node.attrs.level,
          text: node.textContent,
          pos,
        });
      }
    });
    return headings;
  };

  const outline = getOutline();

  const handleSaveVersion = () => {
    onSaveVersion(versionName || undefined);
    setVersionName('');
  };

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="sidebar">
      {/* Tabs */}
      <div className="sidebar-tabs">
        <button
          className={`sidebar-tab ${activeTab === 'outline' ? 'active' : ''}`}
          onClick={() => setActiveTab('outline')}
        >
          <Hash size={14} /> Outline
        </button>
        <button
          className={`sidebar-tab ${activeTab === 'versions' ? 'active' : ''}`}
          onClick={() => setActiveTab('versions')}
        >
          <History size={14} /> History
        </button>
        <button
          className={`sidebar-tab ${activeTab === 'info' ? 'active' : ''}`}
          onClick={() => setActiveTab('info')}
        >
          <FileText size={14} /> Info
        </button>
      </div>

      {/* Tab Content */}
      <div className="sidebar-content">
        {/* Outline Tab */}
        {activeTab === 'outline' && (
          <div className="sidebar-section">
            {outline.length === 0 ? (
              <div className="sidebar-empty">
                <Hash size={32} strokeWidth={1} />
                <p>No headings yet</p>
                <span>Add headings to see the document outline</span>
              </div>
            ) : (
              <div className="outline-list">
                {outline.map((heading, i) => (
                  <button
                    key={i}
                    className={`outline-item level-${heading.level}`}
                    onClick={() => {
                      editor.chain().focus().setTextSelection(heading.pos + 1).run();
                      const element = editor.view.domAtPos(heading.pos + 1);
                      if (element?.node) {
                        element.node.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
                      }
                    }}
                  >
                    <ChevronRight size={12} />
                    <span>{heading.text || 'Untitled'}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Versions Tab */}
        {activeTab === 'versions' && (
          <div className="sidebar-section">
            <div className="version-save-form">
              <input
                className="input"
                placeholder="Version name (optional)"
                value={versionName}
                onChange={(e) => setVersionName(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') handleSaveVersion(); }}
              />
              <button className="btn btn-primary" onClick={handleSaveVersion}>
                <Save size={14} /> Save
              </button>
            </div>
            {versions.length === 0 ? (
              <div className="sidebar-empty">
                <History size={32} strokeWidth={1} />
                <p>No versions saved</p>
                <span>Save a version to keep a snapshot</span>
              </div>
            ) : (
              <div className="version-list">
                {versions.map((v) => (
                  <div key={v.id} className="version-item">
                    <div className="version-info">
                      <span className="version-name">{v.name}</span>
                      <span className="version-time">
                        <Clock size={11} /> {formatTime(v.timestamp)}
                      </span>
                    </div>
                    <div className="version-actions">
                      <button
                        className="btn-icon"
                        onClick={() => onRestoreVersion(v.id)}
                        data-tooltip="Restore"
                      >
                        <RotateCcw size={14} />
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() => onDeleteVersion(v.id)}
                        data-tooltip="Delete"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Info Tab */}
        {activeTab === 'info' && (
          <div className="sidebar-section">
            <div className="info-grid">
              <div className="info-item">
                <span className="info-label">Words</span>
                <span className="info-value">{stats.words.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Characters</span>
                <span className="info-value">{stats.characters.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">No Spaces</span>
                <span className="info-value">{stats.charactersNoSpaces.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Sentences</span>
                <span className="info-value">{stats.sentences.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Paragraphs</span>
                <span className="info-value">{stats.paragraphs.toLocaleString()}</span>
              </div>
              <div className="info-item">
                <span className="info-label">Read Time</span>
                <span className="info-value">{stats.readingTime}</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
