import { useState, useEffect, useCallback } from 'react';

/**
 * Compute document statistics from TipTap editor
 */
export function useDocumentStats(editor) {
  const [stats, setStats] = useState({
    words: 0,
    characters: 0,
    charactersNoSpaces: 0,
    sentences: 0,
    paragraphs: 0,
    readingTime: '0 min',
  });

  const computeStats = useCallback(() => {
    if (!editor) return;

    const text = editor.state.doc.textContent || '';

    /* Words */
    const wordsArr = text.trim().split(/\s+/).filter(w => w.length > 0);
    const words = text.trim().length === 0 ? 0 : wordsArr.length;

    /* Characters */
    const characters = text.length;
    const charactersNoSpaces = text.replace(/\s/g, '').length;

    /* Sentences (simple heuristic) */
    const sentenceMatches = text.match(/[.!?]+\s/g);
    const sentences = sentenceMatches ? sentenceMatches.length : (text.trim().length > 0 ? 1 : 0);

    /* Paragraphs */
    let paragraphs = 0;
    editor.state.doc.descendants((node) => {
      if (node.type.name === 'paragraph' && node.textContent.trim().length > 0) {
        paragraphs++;
      }
    });

    /* Reading time (~238 WPM average) */
    const minutes = Math.ceil(words / 238);
    const readingTime = minutes <= 0 ? '< 1 min' : `${minutes} min`;

    setStats({ words, characters, charactersNoSpaces, sentences, paragraphs, readingTime });
  }, [editor]);

  useEffect(() => {
    if (!editor) return;
    computeStats();
    editor.on('update', computeStats);
    return () => editor.off('update', computeStats);
  }, [editor, computeStats]);

  return stats;
}
