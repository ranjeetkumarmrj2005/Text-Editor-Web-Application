import React from 'react';
import { useEditor, EditorContent, BubbleMenu as TipTapBubbleMenu } from '@tiptap/react';
import { getExtensions } from './extensions';
import MenuBar from './MenuBar';
import BubbleMenuBar from './BubbleMenu';
import './Editor.css';

const Editor = React.forwardRef(({ onEditorReady, focusMode }, ref) => {
  const editor = useEditor({
    extensions: getExtensions(),
    content: '',
    editorProps: {
      attributes: {
        class: 'prose-editor',
        spellcheck: 'true',
      },
      handleDrop: (view, event) => {
        /* Handle image drop */
        const files = event.dataTransfer?.files;
        if (files && files.length > 0) {
          const images = Array.from(files).filter(f => f.type.startsWith('image/'));
          if (images.length > 0) {
            event.preventDefault();
            images.forEach(file => {
              const reader = new FileReader();
              reader.onload = (e) => {
                const pos = view.posAtCoords({ left: event.clientX, top: event.clientY });
                if (pos) {
                  view.dispatch(
                    view.state.tr.insert(
                      pos.pos,
                      view.state.schema.nodes.image.create({ src: e.target.result })
                    )
                  );
                }
              };
              reader.readAsDataURL(file);
            });
            return true;
          }
        }
        return false;
      },
      handlePaste: (view, event) => {
        /* Handle pasted images */
        const items = event.clipboardData?.items;
        if (items) {
          for (const item of items) {
            if (item.type.startsWith('image/')) {
              event.preventDefault();
              const file = item.getAsFile();
              if (file) {
                const reader = new FileReader();
                reader.onload = (e) => {
                  editor.chain().focus().setImage({ src: e.target.result }).run();
                };
                reader.readAsDataURL(file);
              }
              return true;
            }
          }
        }
        return false;
      },
    },
    onCreate: ({ editor: ed }) => {
      if (onEditorReady) onEditorReady(ed);
    },
  });

  /* Expose editor via ref */
  React.useImperativeHandle(ref, () => editor, [editor]);

  if (!editor) return null;

  return (
    <div className={`editor-container ${focusMode ? 'focus-mode' : ''}`}>
      <MenuBar editor={editor} />
      <div className="editor-content-wrapper">
        {editor && (
          <TipTapBubbleMenu
            editor={editor}
            tippyOptions={{
              duration: 150,
              placement: 'top',
              maxWidth: 'none',
            }}
            className="bubble-menu-wrapper"
          >
            <BubbleMenuBar editor={editor} />
          </TipTapBubbleMenu>
        )}
        <EditorContent editor={editor} className="editor-content" />
      </div>
    </div>
  );
});

Editor.displayName = 'Editor';
export default Editor;
