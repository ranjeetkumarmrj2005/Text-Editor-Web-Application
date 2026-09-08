import React, { useEffect, useState } from 'react';
import {
  FileText, Clock, AlignLeft, Type,
} from 'lucide-react';
import './StatusBar.css';

export default function StatusBar({ stats, lastSaveTime, isDirty }) {
  const [saveText, setSaveText] = useState('');

  useEffect(() => {
    const updateSaveText = () => {
      const time = lastSaveTime?.current;
      if (!time) {
        setSaveText('Not saved');
        return;
      }
      const diff = Date.now() - time;
      if (diff < 5000) setSaveText('Saved');
      else if (diff < 60000) setSaveText('Saved just now');
      else if (diff < 3600000) setSaveText(`Saved ${Math.floor(diff / 60000)}m ago`);
      else setSaveText(`Saved ${Math.floor(diff / 3600000)}h ago`);
    };

    updateSaveText();
    const interval = setInterval(updateSaveText, 5000);
    return () => clearInterval(interval);
  }, [lastSaveTime]);

  return (
    <div className="statusbar">
      <div className="statusbar-left">
        <div className="status-item">
          <span className={`save-dot ${isDirty?.current ? 'unsaved' : 'saved'}`} />
          <span>{saveText}</span>
        </div>
      </div>
      <div className="statusbar-right">
        <div className="status-item" data-tooltip="Words">
          <Type size={13} />
          <span>{stats.words.toLocaleString()} words</span>
        </div>
        <div className="status-item" data-tooltip="Characters">
          <AlignLeft size={13} />
          <span>{stats.characters.toLocaleString()} chars</span>
        </div>
        <div className="status-item" data-tooltip="Reading Time">
          <Clock size={13} />
          <span>{stats.readingTime}</span>
        </div>
      </div>
    </div>
  );
}
