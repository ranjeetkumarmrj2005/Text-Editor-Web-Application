import React, { useState, useRef, useEffect, useCallback } from 'react';
import { X, Search, Replace, CaseSensitive, Regex, ChevronDown, ChevronUp } from 'lucide-react';
import './Modals.css';

export default function FindReplace({ editor, isOpen, onClose }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [replaceTerm, setReplaceTerm] = useState('');
  const [caseSensitive, setCaseSensitive] = useState(false);
  const [useRegex, setUseRegex] = useState(false);
  const [matches, setMatches] = useState([]);
  const [currentMatch, setCurrentMatch] = useState(-1);
  const [showReplace, setShowReplace] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [isOpen]);

  /* Find matches in the document */
  const findMatches = useCallback(() => {
    if (!editor || !searchTerm) {
      setMatches([]);
      setCurrentMatch(-1);
      clearHighlights();
      return;
    }

    const doc = editor.state.doc;
    const text = doc.textContent;
    const found = [];

    try {
      let regex;
      if (useRegex) {
        regex = new RegExp(searchTerm, caseSensitive ? 'g' : 'gi');
      } else {
        const escaped = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        regex = new RegExp(escaped, caseSensitive ? 'g' : 'gi');
      }

      let match;
      while ((match = regex.exec(text)) !== null) {
        found.push({ index: match.index, length: match[0].length, text: match[0] });
        if (found.length > 500) break; // safety limit
      }
    } catch {
      // invalid regex
    }

    setMatches(found);
    if (found.length > 0) {
      setCurrentMatch(0);
      highlightMatch(found, 0);
    } else {
      setCurrentMatch(-1);
      clearHighlights();
    }
  }, [editor, searchTerm, caseSensitive, useRegex]);

  useEffect(() => {
    const debounce = setTimeout(findMatches, 200);
    return () => clearTimeout(debounce);
  }, [findMatches]);

  const clearHighlights = () => {
    // Remove any highlight styling from decorations
    // Using TipTap's built-in search would be ideal, but for now we scroll to matches
  };

  const highlightMatch = (matchList, index) => {
    if (!editor || !matchList[index]) return;
    const m = matchList[index];

    // Navigate through the document to find the position
    let offset = 0;
    let targetPos = 0;
    editor.state.doc.descendants((node, pos) => {
      if (node.isText) {
        const end = offset + node.text.length;
        if (offset <= m.index && m.index < end) {
          targetPos = pos + (m.index - offset);
        }
        offset = end;
      }
    });

    if (targetPos > 0) {
      editor.chain()
        .focus()
        .setTextSelection({ from: targetPos, to: targetPos + m.length })
        .run();
      // Scroll into view
      const domPos = editor.view.domAtPos(targetPos);
      if (domPos?.node) {
        const el = domPos.node.nodeType === 3 ? domPos.node.parentElement : domPos.node;
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  };

  const goToNext = () => {
    if (matches.length === 0) return;
    const next = (currentMatch + 1) % matches.length;
    setCurrentMatch(next);
    highlightMatch(matches, next);
  };

  const goToPrev = () => {
    if (matches.length === 0) return;
    const prev = (currentMatch - 1 + matches.length) % matches.length;
    setCurrentMatch(prev);
    highlightMatch(matches, prev);
  };

  const replaceOne = () => {
    if (!editor || matches.length === 0 || currentMatch < 0) return;
    const m = matches[currentMatch];

    // Find position
    let offset = 0;
    let targetPos = 0;
    editor.state.doc.descendants((node, pos) => {
      if (node.isText) {
        const end = offset + node.text.length;
        if (offset <= m.index && m.index < end) {
          targetPos = pos + (m.index - offset);
        }
        offset = end;
      }
    });

    if (targetPos > 0) {
      editor.chain()
        .focus()
        .setTextSelection({ from: targetPos, to: targetPos + m.length })
        .insertContent(replaceTerm)
        .run();
    }

    // Re-find
    setTimeout(findMatches, 50);
  };

  const replaceAll = () => {
    if (!editor || matches.length === 0) return;

    // Work backwards to preserve positions
    const doc = editor.state.doc;
    let text = doc.textContent;
    let positions = [];

    let offset = 0;
    doc.descendants((node, pos) => {
      if (node.isText) {
        positions.push({ pos, offset, length: node.text.length });
        offset += node.text.length;
      }
    });

    // Replace from end to start
    const reversed = [...matches].reverse();
    for (const m of reversed) {
      let targetPos = 0;
      for (const p of positions) {
        if (p.offset <= m.index && m.index < p.offset + p.length) {
          targetPos = p.pos + (m.index - p.offset);
          break;
        }
      }
      if (targetPos > 0) {
        editor.chain()
          .setTextSelection({ from: targetPos, to: targetPos + m.length })
          .insertContent(replaceTerm)
          .run();
      }
    }

    setTimeout(findMatches, 100);
  };

  if (!isOpen) return null;

  return (
    <div className="find-replace-panel">
      <div className="find-replace-header">
        <div className="find-row">
          <div className="find-input-wrapper">
            <Search size={14} className="find-icon" />
            <input
              ref={searchRef}
              className="find-input"
              placeholder="Find..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') goToNext();
                if (e.key === 'Escape') onClose();
              }}
            />
          </div>
          <div className="find-controls">
            <button
              className={`find-option-btn ${caseSensitive ? 'active' : ''}`}
              onClick={() => setCaseSensitive(!caseSensitive)}
              data-tooltip="Case Sensitive"
            >
              <CaseSensitive size={15} />
            </button>
            <button
              className={`find-option-btn ${useRegex ? 'active' : ''}`}
              onClick={() => setUseRegex(!useRegex)}
              data-tooltip="Regex"
            >
              <Regex size={15} />
            </button>
            <span className="find-count">
              {matches.length > 0 ? `${currentMatch + 1}/${matches.length}` : 'No results'}
            </span>
            <button className="find-nav-btn" onClick={goToPrev} disabled={matches.length === 0}>
              <ChevronUp size={16} />
            </button>
            <button className="find-nav-btn" onClick={goToNext} disabled={matches.length === 0}>
              <ChevronDown size={16} />
            </button>
            <button
              className={`find-option-btn ${showReplace ? 'active' : ''}`}
              onClick={() => setShowReplace(!showReplace)}
              data-tooltip="Toggle Replace"
            >
              <Replace size={15} />
            </button>
            <button className="find-close-btn" onClick={onClose}>
              <X size={16} />
            </button>
          </div>
        </div>

        {showReplace && (
          <div className="replace-row">
            <div className="find-input-wrapper">
              <Replace size={14} className="find-icon" />
              <input
                className="find-input"
                placeholder="Replace..."
                value={replaceTerm}
                onChange={(e) => setReplaceTerm(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') replaceOne(); }}
              />
            </div>
            <div className="replace-controls">
              <button className="btn btn-ghost btn-sm" onClick={replaceOne} disabled={matches.length === 0}>
                Replace
              </button>
              <button className="btn btn-ghost btn-sm" onClick={replaceAll} disabled={matches.length === 0}>
                All
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
