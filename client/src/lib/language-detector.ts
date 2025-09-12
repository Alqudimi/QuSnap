export const languageMap: Record<string, string> = {
  'js': 'javascript',
  'jsx': 'javascript',
  'ts': 'typescript',
  'tsx': 'typescript',
  'py': 'python',
  'java': 'java',
  'cpp': 'cpp',
  'c': 'c',
  'cs': 'csharp',
  'html': 'html',
  'css': 'css',
  'scss': 'scss',
  'sass': 'sass',
  'php': 'php',
  'rb': 'ruby',
  'go': 'go',
  'rs': 'rust',
  'swift': 'swift',
  'kt': 'kotlin',
  'dart': 'dart',
  'vue': 'vue',
  'svelte': 'svelte',
  'json': 'json',
  'xml': 'xml',
  'sql': 'sql',
  'sh': 'bash',
  'bash': 'bash',
  'zsh': 'bash',
  'ps1': 'powershell',
  'r': 'r',
  'scala': 'scala',
  'clj': 'clojure',
  'hs': 'haskell',
  'ml': 'ocaml',
  'fs': 'fsharp',
  'elm': 'elm',
  'lua': 'lua',
  'pl': 'perl',
  'vim': 'vim'
};

export function detectLanguageFromExtension(filename: string): string {
  const extension = filename.split('.').pop()?.toLowerCase();
  if (!extension) return 'text';
  
  return languageMap[extension] || 'text';
}

export function getLanguageDisplayName(language: string): string {
  const displayNames: Record<string, string> = {
    'javascript': 'JavaScript',
    'typescript': 'TypeScript',
    'python': 'Python',
    'java': 'Java',
    'cpp': 'C++',
    'c': 'C',
    'csharp': 'C#',
    'html': 'HTML',
    'css': 'CSS',
    'scss': 'SCSS',
    'sass': 'Sass',
    'php': 'PHP',
    'ruby': 'Ruby',
    'go': 'Go',
    'rust': 'Rust',
    'swift': 'Swift',
    'kotlin': 'Kotlin',
    'dart': 'Dart',
    'vue': 'Vue',
    'svelte': 'Svelte',
    'json': 'JSON',
    'xml': 'XML',
    'sql': 'SQL',
    'bash': 'Bash',
    'powershell': 'PowerShell',
    'r': 'R',
    'scala': 'Scala',
    'clojure': 'Clojure',
    'haskell': 'Haskell',
    'ocaml': 'OCaml',
    'fsharp': 'F#',
    'elm': 'Elm',
    'lua': 'Lua',
    'perl': 'Perl',
    'vim': 'Vim'
  };
  
  return displayNames[language] || language.charAt(0).toUpperCase() + language.slice(1);
}
