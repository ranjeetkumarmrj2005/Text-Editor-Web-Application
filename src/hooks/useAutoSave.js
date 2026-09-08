import { useEffect, useRef, useCallback } from 'react';
import { AUTO_SAVE_INTERVAL, STORAGE_KEYS } from '../utils/constants';

/**
 * Auto-save editor content to localStorage
 */
export function useAutoSave(editor, filename) {
  const lastSavedRef = useRef(null);
  const isDirtyRef = useRef(false);
  const lastSaveTimeRef = useRef(null);

  /* Restore content on mount */
  useEffect(() => {
    if (!editor) return;
    const savedContent = localStorage.getItem(STORAGE_KEYS.CONTENT);
    if (savedContent && !editor.getHTML().replace(/<[^>]*>/g, '').trim()) {
      editor.commands.setContent(savedContent);
    }
    lastSaveTimeRef.current = Date.now();
  }, [editor]);

  /* Track changes */
  useEffect(() => {
    if (!editor) return;
    const handler = () => { isDirtyRef.current = true; };
    editor.on('update', handler);
    return () => editor.off('update', handler);
  }, [editor]);

  /* Auto-save interval */
  useEffect(() => {
    if (!editor) return;
    const interval = setInterval(() => {
      if (isDirtyRef.current) {
        const html = editor.getHTML();
        localStorage.setItem(STORAGE_KEYS.CONTENT, html);
        localStorage.setItem(STORAGE_KEYS.FILENAME, filename);
        lastSavedRef.current = html;
        lastSaveTimeRef.current = Date.now();
        isDirtyRef.current = false;
      }
    }, AUTO_SAVE_INTERVAL);
    return () => clearInterval(interval);
  }, [editor, filename]);

  /* Manual save */
  const saveNow = useCallback(() => {
    if (!editor) return;
    const html = editor.getHTML();
    localStorage.setItem(STORAGE_KEYS.CONTENT, html);
    localStorage.setItem(STORAGE_KEYS.FILENAME, filename);
    lastSavedRef.current = html;
    lastSaveTimeRef.current = Date.now();
    isDirtyRef.current = false;
  }, [editor, filename]);

  /* Get saved filename */
  const getSavedFilename = useCallback(() => {
    return localStorage.getItem(STORAGE_KEYS.FILENAME) || 'Untitled';
  }, []);

  return {
    saveNow,
    isDirty: isDirtyRef,
    lastSaveTime: lastSaveTimeRef,
    getSavedFilename,
  };
}
