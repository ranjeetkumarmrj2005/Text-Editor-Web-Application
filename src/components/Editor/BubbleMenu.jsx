import React from 'react';
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough,
  Code, Link as LinkIcon, Highlighter,
} from 'lucide-react';
import './BubbleMenu.css';

export default function BubbleMenuBar({ editor }) {
  if (!editor) return null;

  const handleLink = () => {
    const url = prompt('Enter URL:');
    if (url) {
      const href = url.startsWith('http') ? url : `https://${url}`;
      editor.chain().focus().extendMarkRange('link').setLink({ href }).run();
    }
  };

  return (
    <div className="bubble-menu">
      <button
        className={`bubble-btn ${editor.isActive('bold') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold size={15} />
      </button>
      <button
        className={`bubble-btn ${editor.isActive('italic') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic size={15} />
      </button>
      <button
        className={`bubble-btn ${editor.isActive('underline') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon size={15} />
      </button>
      <button
        className={`bubble-btn ${editor.isActive('strike') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough size={15} />
      </button>
      <span className="bubble-divider" />
      <button
        className={`bubble-btn ${editor.isActive('code') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        <Code size={15} />
      </button>
      <button
        className={`bubble-btn ${editor.isActive('highlight') ? 'active' : ''}`}
        onClick={() => editor.chain().focus().toggleHighlight().run()}
      >
        <Highlighter size={15} />
      </button>
      <span className="bubble-divider" />
      <button
        className={`bubble-btn ${editor.isActive('link') ? 'active' : ''}`}
        onClick={handleLink}
      >
        <LinkIcon size={15} />
      </button>
    </div>
  );
}
