import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Heading1, Heading2, Heading3, List, ListOrdered, ListChecks,
  Quote, Code2, Table, ImageIcon, Minus,
} from 'lucide-react';
import './SlashCommand.css';

const ICON_MAP = {
  Heading1, Heading2, Heading3, List, ListOrdered, ListChecks,
  Quote, Code2, Table, ImageIcon, Minus,
};

const COMMANDS = [
  { label: 'Heading 1', description: 'Large heading', icon: 'Heading1', command: 'heading1' },
  { label: 'Heading 2', description: 'Medium heading', icon: 'Heading2', command: 'heading2' },
  { label: 'Heading 3', description: 'Small heading', icon: 'Heading3', command: 'heading3' },
  { label: 'Bullet List', description: 'Unordered list', icon: 'List', command: 'bulletList' },
  { label: 'Numbered List', description: 'Ordered list', icon: 'ListOrdered', command: 'orderedList' },
  { label: 'Task List', description: 'Checklist with tasks', icon: 'ListChecks', command: 'taskList' },
  { label: 'Blockquote', description: 'Quoted text block', icon: 'Quote', command: 'blockquote' },
  { label: 'Code Block', description: 'Syntax highlighted code', icon: 'Code2', command: 'codeBlock' },
  { label: 'Table', description: 'Insert a table', icon: 'Table', command: 'table' },
  { label: 'Image', description: 'Insert an image', icon: 'ImageIcon', command: 'image' },
  { label: 'Divider', description: 'Visual separator', icon: 'Minus', command: 'horizontalRule' },
];

export default function SlashCommand({ editor, isOpen, onClose, position }) {
  const [filter, setFilter] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const menuRef = useRef(null);

  const filtered = COMMANDS.filter(cmd =>
    cmd.label.toLowerCase().includes(filter.toLowerCase()) ||
    cmd.description.toLowerCase().includes(filter.toLowerCase())
  );

  useEffect(() => {
    setSelectedIndex(0);
    setFilter('');
  }, [isOpen]);

  const executeCommand = useCallback((cmd) => {
    /* Delete the slash character */
    editor.chain().focus().deleteRange({
      from: editor.state.selection.from - filter.length - 1,
      to: editor.state.selection.from,
    }).run();

    switch (cmd.command) {
      case 'heading1':
        editor.chain().focus().toggleHeading({ level: 1 }).run();
        break;
      case 'heading2':
        editor.chain().focus().toggleHeading({ level: 2 }).run();
        break;
      case 'heading3':
        editor.chain().focus().toggleHeading({ level: 3 }).run();
        break;
      case 'bulletList':
        editor.chain().focus().toggleBulletList().run();
        break;
      case 'orderedList':
        editor.chain().focus().toggleOrderedList().run();
        break;
      case 'taskList':
        editor.chain().focus().toggleTaskList().run();
        break;
      case 'blockquote':
        editor.chain().focus().toggleBlockquote().run();
        break;
      case 'codeBlock':
        editor.chain().focus().toggleCodeBlock().run();
        break;
      case 'table':
        editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
        break;
      case 'image': {
        const url = prompt('Enter image URL:');
        if (url) editor.chain().focus().setImage({ src: url }).run();
        break;
      }
      case 'horizontalRule':
        editor.chain().focus().setHorizontalRule().run();
        break;
    }
    onClose();
  }, [editor, filter, onClose]);

  /* Keyboard navigation */
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex(prev => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(prev => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) executeCommand(filtered[selectedIndex]);
      } else if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Backspace' && filter.length === 0) {
        onClose();
      } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        setFilter(prev => prev + e.key);
      } else if (e.key === 'Backspace') {
        setFilter(prev => prev.slice(0, -1));
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    return () => window.removeEventListener('keydown', handleKeyDown, true);
  }, [isOpen, filter, selectedIndex, filtered, executeCommand, onClose]);

  if (!isOpen || filtered.length === 0) return null;

  return (
    <div
      className="slash-menu"
      ref={menuRef}
      style={{
        top: position?.top || 0,
        left: position?.left || 0,
      }}
    >
      <div className="slash-menu-header">
        <span className="slash-menu-title">Commands</span>
        {filter && <span className="slash-filter-text">/{filter}</span>}
      </div>
      <div className="slash-menu-list">
        {filtered.map((cmd, index) => {
          const IconComponent = ICON_MAP[cmd.icon];
          return (
            <button
              key={cmd.command}
              className={`slash-item ${index === selectedIndex ? 'selected' : ''}`}
              onClick={() => executeCommand(cmd)}
              onMouseEnter={() => setSelectedIndex(index)}
            >
              <div className="slash-item-icon">
                {IconComponent && <IconComponent size={18} />}
              </div>
              <div className="slash-item-text">
                <span className="slash-item-label">{cmd.label}</span>
                <span className="slash-item-desc">{cmd.description}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
