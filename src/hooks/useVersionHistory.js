import { useState, useCallback, useEffect } from 'react';
import { STORAGE_KEYS } from '../utils/constants';

/**
 * Version history: save and restore named snapshots to localStorage
 */
export function useVersionHistory(editor) {
  const [versions, setVersions] = useState([]);

  /* Load versions from storage on mount */
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.VERSIONS);
      if (saved) setVersions(JSON.parse(saved));
    } catch {
      /* ignore parse errors */
    }
  }, []);

  /* Persist versions to storage */
  const persist = useCallback((v) => {
    localStorage.setItem(STORAGE_KEYS.VERSIONS, JSON.stringify(v));
  }, []);

  /* Save a new version snapshot */
  const saveVersion = useCallback((name) => {
    if (!editor) return;
    const version = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      name: name || `Version ${versions.length + 1}`,
      content: editor.getHTML(),
      timestamp: Date.now(),
    };
    const updated = [version, ...versions].slice(0, 50); // keep max 50
    setVersions(updated);
    persist(updated);
    return version;
  }, [editor, versions, persist]);

  /* Restore a version */
  const restoreVersion = useCallback((id) => {
    if (!editor) return;
    const version = versions.find(v => v.id === id);
    if (version) {
      editor.commands.setContent(version.content);
    }
  }, [editor, versions]);

  /* Delete a version */
  const deleteVersion = useCallback((id) => {
    const updated = versions.filter(v => v.id !== id);
    setVersions(updated);
    persist(updated);
  }, [versions, persist]);

  return { versions, saveVersion, restoreVersion, deleteVersion };
}
