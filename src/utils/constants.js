/* Font families available in the editor */
export const FONT_FAMILIES = [
  { name: 'Inter', value: 'Inter' },
  { name: 'Roboto', value: 'Roboto' },
  { name: 'Open Sans', value: 'Open Sans' },
  { name: 'Nunito', value: 'Nunito' },
  { name: 'Outfit', value: 'Outfit' },
  { name: 'Source Sans 3', value: 'Source Sans 3' },
  { name: 'Lora', value: 'Lora' },
  { name: 'Merriweather', value: 'Merriweather' },
  { name: 'Playfair Display', value: 'Playfair Display' },
  { name: 'JetBrains Mono', value: 'JetBrains Mono' },
];

/* Font sizes for the size picker */
export const FONT_SIZES = [
  { label: '10', value: '10px' },
  { label: '12', value: '12px' },
  { label: '14', value: '14px' },
  { label: '16', value: '16px' },
  { label: '18', value: '18px' },
  { label: '20', value: '20px' },
  { label: '24', value: '24px' },
  { label: '28', value: '28px' },
  { label: '32', value: '32px' },
  { label: '36', value: '36px' },
  { label: '48', value: '48px' },
  { label: '64', value: '64px' },
];

/* Heading options */
export const HEADINGS = [
  { label: 'Heading 1', level: 1, shortcut: 'Ctrl+Alt+1' },
  { label: 'Heading 2', level: 2, shortcut: 'Ctrl+Alt+2' },
  { label: 'Heading 3', level: 3, shortcut: 'Ctrl+Alt+3' },
  { label: 'Heading 4', level: 4, shortcut: 'Ctrl+Alt+4' },
  { label: 'Heading 5', level: 5, shortcut: 'Ctrl+Alt+5' },
  { label: 'Heading 6', level: 6, shortcut: 'Ctrl+Alt+6' },
];

/* Preset color palette */
export const COLOR_PRESETS = [
  '#ffffff', '#f8f9fa', '#e9ecef', '#dee2e6', '#ced4da',
  '#adb5bd', '#6c757d', '#495057', '#343a40', '#212529',
  '#ef4444', '#f97316', '#f59e0b', '#eab308', '#84cc16',
  '#22c55e', '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1',
  '#8b5cf6', '#a855f7', '#d946ef', '#ec4899', '#f43f5e',
  '#fca5a5', '#fdba74', '#fde047', '#86efac', '#67e8f9',
  '#a5b4fc', '#c4b5fd', '#f0abfc', '#fda4af', '#fecdd3',
];

/* Keyboard shortcuts definition */
export const SHORTCUTS = [
  { category: 'Text Formatting', items: [
    { keys: 'Ctrl+B', description: 'Bold' },
    { keys: 'Ctrl+I', description: 'Italic' },
    { keys: 'Ctrl+U', description: 'Underline' },
    { keys: 'Ctrl+Shift+X', description: 'Strikethrough' },
    { keys: 'Ctrl+E', description: 'Inline Code' },
    { keys: 'Ctrl+Shift+H', description: 'Highlight' },
  ]},
  { category: 'Paragraph & Block', items: [
    { keys: 'Ctrl+Alt+1–6', description: 'Heading 1–6' },
    { keys: 'Ctrl+Alt+0', description: 'Paragraph' },
    { keys: 'Ctrl+Shift+7', description: 'Ordered List' },
    { keys: 'Ctrl+Shift+8', description: 'Bullet List' },
    { keys: 'Ctrl+Shift+9', description: 'Blockquote' },
    { keys: 'Tab', description: 'Indent / Sink List' },
    { keys: 'Shift+Tab', description: 'Outdent / Lift List' },
  ]},
  { category: 'Insert', items: [
    { keys: 'Ctrl+K', description: 'Insert Link' },
    { keys: '/', description: 'Slash Command Menu' },
    { keys: 'Ctrl+Enter', description: 'Horizontal Rule' },
  ]},
  { category: 'General', items: [
    { keys: 'Ctrl+Z', description: 'Undo' },
    { keys: 'Ctrl+Shift+Z', description: 'Redo' },
    { keys: 'Ctrl+S', description: 'Save' },
    { keys: 'Ctrl+H', description: 'Find & Replace' },
    { keys: 'Ctrl+/', description: 'Shortcuts Cheat Sheet' },
    { keys: 'F11', description: 'Toggle Fullscreen' },
  ]},
];

/* Code block supported languages */
export const CODE_LANGUAGES = [
  { label: 'Plain Text', value: null },
  { label: 'JavaScript', value: 'javascript' },
  { label: 'TypeScript', value: 'typescript' },
  { label: 'Python', value: 'python' },
  { label: 'Java', value: 'java' },
  { label: 'C++', value: 'cpp' },
  { label: 'C#', value: 'csharp' },
  { label: 'Go', value: 'go' },
  { label: 'Rust', value: 'rust' },
  { label: 'HTML', value: 'html' },
  { label: 'CSS', value: 'css' },
  { label: 'JSON', value: 'json' },
  { label: 'SQL', value: 'sql' },
  { label: 'Bash', value: 'bash' },
  { label: 'PHP', value: 'php' },
  { label: 'Ruby', value: 'ruby' },
  { label: 'Swift', value: 'swift' },
  { label: 'Kotlin', value: 'kotlin' },
  { label: 'YAML', value: 'yaml' },
  { label: 'Markdown', value: 'markdown' },
  { label: 'XML', value: 'xml' },
];

/* Slash command options */
export const SLASH_COMMANDS = [
  { label: 'Heading 1', description: 'Large heading', icon: 'Heading1', command: 'heading1' },
  { label: 'Heading 2', description: 'Medium heading', icon: 'Heading2', command: 'heading2' },
  { label: 'Heading 3', description: 'Small heading', icon: 'Heading3', command: 'heading3' },
  { label: 'Bullet List', description: 'Unordered list', icon: 'List', command: 'bulletList' },
  { label: 'Numbered List', description: 'Ordered list', icon: 'ListOrdered', command: 'orderedList' },
  { label: 'Task List', description: 'Checklist with tasks', icon: 'ListChecks', command: 'taskList' },
  { label: 'Blockquote', description: 'Quoted text block', icon: 'Quote', command: 'blockquote' },
  { label: 'Code Block', description: 'Syntax highlighted code', icon: 'Code2', command: 'codeBlock' },
  { label: 'Table', description: 'Insert a table', icon: 'Table', command: 'table' },
  { label: 'Image', description: 'Insert an image', icon: 'ImageIcon', command: 'image' },
  { label: 'Horizontal Rule', description: 'Visual separator', icon: 'Minus', command: 'horizontalRule' },
];

/* Emoji categories and popular emoji */
export const EMOJI_CATEGORIES = {
  'Smileys': ['😀','😃','😄','😁','😆','😅','🤣','😂','🙂','😊','😇','🥰','😍','🤩','😘','😗','😚','😙','🥲','😋','😛','😜','🤪','😝','🤑','🤗','🤭','🤫','🤔','🫡','🤐','🤨','😐','😑','😶','🫥','😏','😒','🙄','😬','🤥','😌','😔','😪','🤤','😴','😷','🤒','🤕','🤢','🤮','🥴','😵','🤯','🤠','🥳','🥸','😎','🤓','🧐'],
  'Gestures': ['👋','🤚','🖐️','✋','🖖','🫱','🫲','🫳','🫴','👌','🤌','🤏','✌️','🤞','🫰','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️','🫵','👍','👎','✊','👊','🤛','🤜','👏','🙌','🫶','👐','🤲','🤝','🙏'],
  'Hearts': ['❤️','🧡','💛','💚','💙','💜','🖤','🤍','🤎','💔','❣️','💕','💞','💓','💗','💖','💘','💝','💟'],
  'Objects': ['📝','📄','📃','📋','📌','📎','🖇️','📐','📏','✂️','🗂️','📁','📂','💼','📊','📈','📉','🗒️','🗓️','📅','📆','🔖','🏷️','💡','🔔','🔍','🔎','🔗','📧','✉️','📩','📨','📫'],
  'Symbols': ['✅','❌','⭕','❗','❓','‼️','⁉️','💯','🔴','🟠','🟡','🟢','🔵','🟣','⚫','⚪','🟤','🔺','🔻','🔸','🔹','🔶','🔷','⬛','⬜','◼️','◻️','▪️','▫️','🔘','🔲','🔳','⭐','🌟','💫','✨','⚡','🔥','💥','🎯'],
};

/* Auto-save interval */
export const AUTO_SAVE_INTERVAL = 5000; // 5 seconds

/* Local storage keys */
export const STORAGE_KEYS = {
  CONTENT: 'apex-editor-content',
  FILENAME: 'apex-editor-filename',
  VERSIONS: 'apex-editor-versions',
};
