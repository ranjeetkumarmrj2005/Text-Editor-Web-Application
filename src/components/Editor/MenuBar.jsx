import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Code, Superscript, Subscript,
  Heading1, Heading2, Heading3, Heading4, Heading5, Heading6,
  AlignLeft, AlignCenter, AlignRight, AlignJustify,
  List, ListOrdered, ListChecks, Quote, Minus,
  Undo2, Redo2, Link as LinkIcon, Unlink, ImageIcon, Table as TableIcon,
  Code2, Highlighter, Type, Palette, IndentIncrease, IndentDecrease,
  ChevronDown,
} from 'lucide-react';
import { FONT_FAMILIES, FONT_SIZES, COLOR_PRESETS } from '../../utils/constants';
import './MenuBar.css';

export default function MenuBar({ editor }) {
  const [showFontFamily, setShowFontFamily] = useState(false);
  const [showFontSize, setShowFontSize] = useState(false);
  const [showTextColor, setShowTextColor] = useState(false);
  const [showHighlightColor, setShowHighlightColor] = useState(false);
  const [showHeadings, setShowHeadings] = useState(false);
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [tableCols, setTableCols] = useState(0);
  const [tableRows, setTableRows] = useState(0);
  const [linkUrl, setLinkUrl] = useState('');
  const [showLinkInput, setShowLinkInput] = useState(false);
  const [showImageInput, setShowImageInput] = useState(false);
  const [imageUrl, setImageUrl] = useState('');

  const dropdownRef = useRef(null);

  /* Close dropdowns on outside click */
  useEffect(() => {
    const handleClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        closeAllDropdowns();
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const closeAllDropdowns = () => {
    setShowFontFamily(false);
    setShowFontSize(false);
    setShowTextColor(false);
    setShowHighlightColor(false);
    setShowHeadings(false);
    setShowTablePicker(false);
    setShowLinkInput(false);
    setShowImageInput(false);
  };

  const toggleDropdown = (setter) => {
    closeAllDropdowns();
    setter(prev => !prev);
  };

  if (!editor) return null;

  const ToolButton = ({ onClick, isActive, icon: Icon, tooltip, size = 18 }) => (
    <button
      className={`toolbar-btn ${isActive ? 'active' : ''}`}
      onClick={(e) => { e.preventDefault(); onClick(); }}
      data-tooltip={tooltip}
      type="button"
    >
      <Icon size={size} />
    </button>
  );

  const getCurrentFontFamily = () => {
    const attrs = editor.getAttributes('textStyle');
    return attrs.fontFamily || 'Inter';
  };

  const getCurrentHeading = () => {
    for (let i = 1; i <= 6; i++) {
      if (editor.isActive('heading', { level: i })) return `H${i}`;
    }
    return 'Paragraph';
  };

  const handleSetLink = () => {
    if (linkUrl) {
      const url = linkUrl.startsWith('http') ? linkUrl : `https://${linkUrl}`;
      editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
      setLinkUrl('');
      setShowLinkInput(false);
    }
  };

  const handleInsertImage = () => {
    if (imageUrl) {
      editor.chain().focus().setImage({ src: imageUrl }).run();
      setImageUrl('');
      setShowImageInput(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        editor.chain().focus().setImage({ src: ev.target.result }).run();
      };
      reader.readAsDataURL(file);
    }
    setShowImageInput(false);
  };

  return (
    <div className="menubar" ref={dropdownRef}>
      {/* Undo / Redo */}
      <div className="toolbar-group">
        <ToolButton
          onClick={() => editor.chain().focus().undo().run()}
          isActive={false}
          icon={Undo2}
          tooltip="Undo (Ctrl+Z)"
        />
        <ToolButton
          onClick={() => editor.chain().focus().redo().run()}
          isActive={false}
          icon={Redo2}
          tooltip="Redo (Ctrl+Shift+Z)"
        />
      </div>

      <span className="toolbar-divider" />

      {/* Heading Dropdown */}
      <div className="toolbar-group">
        <div className="dropdown-container">
          <button
            className="toolbar-dropdown-btn"
            onClick={() => toggleDropdown(setShowHeadings)}
            type="button"
          >
            <span>{getCurrentHeading()}</span>
            <ChevronDown size={14} />
          </button>
          {showHeadings && (
            <div className="dropdown-menu">
              <button
                className={`dropdown-item ${!editor.isActive('heading') ? 'active' : ''}`}
                onClick={() => { editor.chain().focus().setParagraph().run(); setShowHeadings(false); }}
              >
                <Type size={16} /> Paragraph
              </button>
              {[
                { level: 1, icon: Heading1, label: 'Heading 1' },
                { level: 2, icon: Heading2, label: 'Heading 2' },
                { level: 3, icon: Heading3, label: 'Heading 3' },
                { level: 4, icon: Heading4, label: 'Heading 4' },
                { level: 5, icon: Heading5, label: 'Heading 5' },
                { level: 6, icon: Heading6, label: 'Heading 6' },
              ].map(({ level, icon: HeadingIcon, label }) => (
                <button
                  key={level}
                  className={`dropdown-item ${editor.isActive('heading', { level }) ? 'active' : ''}`}
                  onClick={() => {
                    editor.chain().focus().toggleHeading({ level }).run();
                    setShowHeadings(false);
                  }}
                >
                  <HeadingIcon size={16} /> {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Font Family Dropdown */}
      <div className="toolbar-group">
        <div className="dropdown-container">
          <button
            className="toolbar-dropdown-btn font-family-btn"
            onClick={() => toggleDropdown(setShowFontFamily)}
            type="button"
          >
            <span>{getCurrentFontFamily()}</span>
            <ChevronDown size={14} />
          </button>
          {showFontFamily && (
            <div className="dropdown-menu font-dropdown">
              {FONT_FAMILIES.map(({ name, value }) => (
                <button
                  key={value}
                  className={`dropdown-item ${getCurrentFontFamily() === value ? 'active' : ''}`}
                  style={{ fontFamily: value }}
                  onClick={() => {
                    editor.chain().focus().setFontFamily(value).run();
                    setShowFontFamily(false);
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Font Size Dropdown */}
      <div className="toolbar-group">
        <div className="dropdown-container">
          <button
            className="toolbar-dropdown-btn font-size-btn"
            onClick={() => toggleDropdown(setShowFontSize)}
            type="button"
          >
            <span>{editor.getAttributes('textStyle').fontSize || '16px'}</span>
            <ChevronDown size={14} />
          </button>
          {showFontSize && (
            <div className="dropdown-menu size-dropdown">
              {FONT_SIZES.map(({ label, value }) => (
                <button
                  key={value}
                  className={`dropdown-item ${editor.getAttributes('textStyle').fontSize === value ? 'active' : ''}`}
                  onClick={() => {
                    editor.chain().focus().setFontSize(value).run();
                    setShowFontSize(false);
                  }}
                >
                  {label}px
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <span className="toolbar-divider" />

      {/* Text Formatting */}
      <div className="toolbar-group">
        <ToolButton
          onClick={() => editor.chain().focus().toggleBold().run()}
          isActive={editor.isActive('bold')}
          icon={Bold}
          tooltip="Bold (Ctrl+B)"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleItalic().run()}
          isActive={editor.isActive('italic')}
          icon={Italic}
          tooltip="Italic (Ctrl+I)"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          isActive={editor.isActive('underline')}
          icon={UnderlineIcon}
          tooltip="Underline (Ctrl+U)"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleStrike().run()}
          isActive={editor.isActive('strike')}
          icon={Strikethrough}
          tooltip="Strikethrough"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          isActive={editor.isActive('superscript')}
          icon={Superscript}
          tooltip="Superscript"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          isActive={editor.isActive('subscript')}
          icon={Subscript}
          tooltip="Subscript"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleCode().run()}
          isActive={editor.isActive('code')}
          icon={Code}
          tooltip="Inline Code (Ctrl+E)"
        />
      </div>

      <span className="toolbar-divider" />

      {/* Text Color */}
      <div className="toolbar-group">
        <div className="dropdown-container">
          <button
            className="toolbar-btn color-btn"
            onClick={() => toggleDropdown(setShowTextColor)}
            data-tooltip="Text Color"
            type="button"
          >
            <Palette size={18} />
            <span
              className="color-indicator"
              style={{ background: editor.getAttributes('textStyle').color || '#ffffff' }}
            />
          </button>
          {showTextColor && (
            <div className="dropdown-menu color-picker-dropdown">
              <div className="color-picker-label">Text Color</div>
              <div className="color-grid">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color}
                    className="color-swatch"
                    style={{ background: color }}
                    onClick={() => {
                      editor.chain().focus().setColor(color).run();
                      setShowTextColor(false);
                    }}
                  />
                ))}
              </div>
              <button
                className="dropdown-item reset-color-btn"
                onClick={() => {
                  editor.chain().focus().unsetColor().run();
                  setShowTextColor(false);
                }}
              >
                Reset to default
              </button>
            </div>
          )}
        </div>

        {/* Highlight Color */}
        <div className="dropdown-container">
          <button
            className="toolbar-btn color-btn"
            onClick={() => toggleDropdown(setShowHighlightColor)}
            data-tooltip="Highlight"
            type="button"
          >
            <Highlighter size={18} />
            <span
              className="color-indicator highlight-ind"
              style={{ background: editor.getAttributes('highlight').color || '#fde047' }}
            />
          </button>
          {showHighlightColor && (
            <div className="dropdown-menu color-picker-dropdown">
              <div className="color-picker-label">Highlight Color</div>
              <div className="color-grid">
                {COLOR_PRESETS.map((color) => (
                  <button
                    key={color}
                    className="color-swatch"
                    style={{ background: color }}
                    onClick={() => {
                      editor.chain().focus().toggleHighlight({ color }).run();
                      setShowHighlightColor(false);
                    }}
                  />
                ))}
              </div>
              <button
                className="dropdown-item reset-color-btn"
                onClick={() => {
                  editor.chain().focus().unsetHighlight().run();
                  setShowHighlightColor(false);
                }}
              >
                Remove highlight
              </button>
            </div>
          )}
        </div>
      </div>

      <span className="toolbar-divider" />

      {/* Alignment */}
      <div className="toolbar-group">
        <ToolButton
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          isActive={editor.isActive({ textAlign: 'left' })}
          icon={AlignLeft}
          tooltip="Align Left"
        />
        <ToolButton
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          isActive={editor.isActive({ textAlign: 'center' })}
          icon={AlignCenter}
          tooltip="Align Center"
        />
        <ToolButton
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          isActive={editor.isActive({ textAlign: 'right' })}
          icon={AlignRight}
          tooltip="Align Right"
        />
        <ToolButton
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          isActive={editor.isActive({ textAlign: 'justify' })}
          icon={AlignJustify}
          tooltip="Justify"
        />
      </div>

      <span className="toolbar-divider" />

      {/* Lists */}
      <div className="toolbar-group">
        <ToolButton
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          isActive={editor.isActive('bulletList')}
          icon={List}
          tooltip="Bullet List"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          isActive={editor.isActive('orderedList')}
          icon={ListOrdered}
          tooltip="Numbered List"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleTaskList().run()}
          isActive={editor.isActive('taskList')}
          icon={ListChecks}
          tooltip="Task List"
        />
        <ToolButton
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          isActive={editor.isActive('blockquote')}
          icon={Quote}
          tooltip="Blockquote"
        />
        <ToolButton
          onClick={() => editor.commands.indent()}
          isActive={false}
          icon={IndentIncrease}
          tooltip="Indent (Tab)"
        />
        <ToolButton
          onClick={() => editor.commands.outdent()}
          isActive={false}
          icon={IndentDecrease}
          tooltip="Outdent (Shift+Tab)"
        />
      </div>

      <span className="toolbar-divider" />

      {/* Insert: Link, Image, Table, Code Block, HR */}
      <div className="toolbar-group">
        {/* Link */}
        <div className="dropdown-container">
          <ToolButton
            onClick={() => {
              if (editor.isActive('link')) {
                editor.chain().focus().unsetLink().run();
              } else {
                const prev = editor.getAttributes('link').href || '';
                setLinkUrl(prev);
                toggleDropdown(setShowLinkInput);
              }
            }}
            isActive={editor.isActive('link')}
            icon={editor.isActive('link') ? Unlink : LinkIcon}
            tooltip={editor.isActive('link') ? 'Remove Link' : 'Insert Link (Ctrl+K)'}
          />
          {showLinkInput && (
            <div className="dropdown-menu link-input-dropdown">
              <div className="link-input-wrapper">
                <input
                  className="input"
                  type="url"
                  placeholder="https://example.com"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSetLink(); }}
                  autoFocus
                />
                <button className="btn btn-primary" onClick={handleSetLink}>
                  Set
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Image */}
        <div className="dropdown-container">
          <ToolButton
            onClick={() => toggleDropdown(setShowImageInput)}
            isActive={false}
            icon={ImageIcon}
            tooltip="Insert Image"
          />
          {showImageInput && (
            <div className="dropdown-menu image-input-dropdown">
              <div className="color-picker-label">Insert Image</div>
              <div className="link-input-wrapper">
                <input
                  className="input"
                  type="url"
                  placeholder="Paste image URL..."
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleInsertImage(); }}
                  autoFocus
                />
                <button className="btn btn-primary" onClick={handleInsertImage}>
                  Add
                </button>
              </div>
              <div className="dropdown-divider" />
              <label className="dropdown-item upload-label">
                <ImageIcon size={16} /> Upload from device
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  style={{ display: 'none' }}
                />
              </label>
            </div>
          )}
        </div>

        {/* Table Picker */}
        <div className="dropdown-container">
          <ToolButton
            onClick={() => toggleDropdown(setShowTablePicker)}
            isActive={editor.isActive('table')}
            icon={TableIcon}
            tooltip="Insert Table"
          />
          {showTablePicker && (
            <div className="dropdown-menu table-picker-dropdown">
              <div className="color-picker-label">
                {tableRows > 0 ? `${tableRows} × ${tableCols}` : 'Insert Table'}
              </div>
              <div className="table-grid">
                {Array.from({ length: 8 }, (_, row) =>
                  Array.from({ length: 8 }, (_, col) => (
                    <div
                      key={`${row}-${col}`}
                      className={`table-cell-picker ${row < tableRows && col < tableCols ? 'selected' : ''}`}
                      onMouseEnter={() => { setTableRows(row + 1); setTableCols(col + 1); }}
                      onClick={() => {
                        editor.chain().focus()
                          .insertTable({ rows: row + 1, cols: col + 1, withHeaderRow: true })
                          .run();
                        setShowTablePicker(false);
                        setTableRows(0);
                        setTableCols(0);
                      }}
                    />
                  ))
                )}
              </div>
              {editor.isActive('table') && (
                <>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().addRowAfter().run(); setShowTablePicker(false); }}>
                    Add Row Below
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().addRowBefore().run(); setShowTablePicker(false); }}>
                    Add Row Above
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().addColumnAfter().run(); setShowTablePicker(false); }}>
                    Add Column Right
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().addColumnBefore().run(); setShowTablePicker(false); }}>
                    Add Column Left
                  </button>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().deleteRow().run(); setShowTablePicker(false); }}>
                    Delete Row
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().deleteColumn().run(); setShowTablePicker(false); }}>
                    Delete Column
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().mergeCells().run(); setShowTablePicker(false); }}>
                    Merge Cells
                  </button>
                  <button className="dropdown-item" onClick={() => { editor.chain().focus().splitCell().run(); setShowTablePicker(false); }}>
                    Split Cell
                  </button>
                  <div className="dropdown-divider" />
                  <button className="dropdown-item danger" onClick={() => { editor.chain().focus().deleteTable().run(); setShowTablePicker(false); }}>
                    Delete Table
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Code Block */}
        <ToolButton
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          isActive={editor.isActive('codeBlock')}
          icon={Code2}
          tooltip="Code Block"
        />

        {/* Horizontal Rule */}
        <ToolButton
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          isActive={false}
          icon={Minus}
          tooltip="Horizontal Rule"
        />
      </div>
    </div>
  );
}
