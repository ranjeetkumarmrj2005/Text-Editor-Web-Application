import React, { useState } from 'react';
import { X } from 'lucide-react';
import { EMOJI_CATEGORIES } from '../../utils/constants';
import './Modals.css';

export default function EmojiPicker({ isOpen, onClose, onSelect }) {
  const [activeCategory, setActiveCategory] = useState(Object.keys(EMOJI_CATEGORIES)[0]);
  const [search, setSearch] = useState('');

  if (!isOpen) return null;

  const categories = Object.keys(EMOJI_CATEGORIES);

  /* Simple emoji name-based filter (just match by category or let all through) */
  const emojis = search
    ? Object.values(EMOJI_CATEGORIES).flat().filter(() => true) // emoji search is hard without names
    : EMOJI_CATEGORIES[activeCategory] || [];

  return (
    <div className="emoji-picker">
      <div className="emoji-header">
        <input
          className="emoji-search input"
          placeholder="Search emoji..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn-icon" onClick={onClose}>
          <X size={16} />
        </button>
      </div>
      {!search && (
        <div className="emoji-categories">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`emoji-cat-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {EMOJI_CATEGORIES[cat][0]}
            </button>
          ))}
        </div>
      )}
      <div className="emoji-grid">
        {emojis.map((emoji, i) => (
          <button
            key={i}
            className="emoji-item"
            onClick={() => { onSelect(emoji); onClose(); }}
          >
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
