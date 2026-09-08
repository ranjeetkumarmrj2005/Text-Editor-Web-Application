import React from 'react';
import { X } from 'lucide-react';
import { SHORTCUTS } from '../../utils/constants';
import './Modals.css';

export default function ShortcutsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content shortcuts-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>⌨️ Keyboard Shortcuts</h3>
          <button className="btn-icon" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body shortcuts-body">
          {SHORTCUTS.map((category) => (
            <div key={category.category} className="shortcut-category">
              <h4 className="shortcut-category-title">{category.category}</h4>
              <div className="shortcut-list">
                {category.items.map((item) => (
                  <div key={item.keys} className="shortcut-item">
                    <span className="shortcut-desc">{item.description}</span>
                    <div className="shortcut-keys">
                      {item.keys.split('+').map((key, i) => (
                        <React.Fragment key={i}>
                          {i > 0 && <span className="shortcut-plus">+</span>}
                          <kbd className="shortcut-key">{key}</kbd>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
