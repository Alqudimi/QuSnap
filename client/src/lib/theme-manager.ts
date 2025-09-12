export interface ThemeDefinition {
  id: string;
  name: string;
  cssUrl: string;
  backgroundColor: string;
  textColor: string;
}

export const PRISM_THEMES: Record<string, ThemeDefinition> = {
  'tomorrow': {
    id: 'tomorrow',
    name: 'Tomorrow',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-tomorrow.min.css',
    backgroundColor: '#2d3748',
    textColor: '#e2e8f0'
  },
  'dark': {
    id: 'dark',
    name: 'Dark',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-dark.min.css',
    backgroundColor: '#2d3748',
    textColor: '#e2e8f0'
  },
  'light': {
    id: 'light',
    name: 'Light',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism.min.css',
    backgroundColor: '#ffffff',
    textColor: '#24292e'
  },
  'solarized': {
    id: 'solarized',
    name: 'Solarized Light',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-solarizedlight.min.css',
    backgroundColor: '#fdf6e3',
    textColor: '#586e75'
  },
  'twilight': {
    id: 'twilight',
    name: 'Twilight',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-twilight.min.css',
    backgroundColor: '#141414',
    textColor: '#f7f3ff'
  },
  'coy': {
    id: 'coy',
    name: 'Coy',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-coy.min.css',
    backgroundColor: '#fdfdfd',
    textColor: '#5e6687'
  },
  'funky': {
    id: 'funky',
    name: 'Funky',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-funky.min.css',
    backgroundColor: '#000000',
    textColor: '#ffffff'
  },
  'okaidia': {
    id: 'okaidia',
    name: 'Okaidia',
    cssUrl: 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-okaidia.min.css',
    backgroundColor: '#272822',
    textColor: '#f8f8f2'
  }
};

let currentThemeLink: HTMLLinkElement | null = null;

export function loadPrismTheme(themeId: string): Promise<void> {
  return new Promise((resolve) => {
    // Remove current theme
    if (currentThemeLink) {
      currentThemeLink.remove();
      currentThemeLink = null;
    }

    // Don't load CSS for custom theme
    if (themeId === 'custom') {
      resolve();
      return;
    }

    const theme = PRISM_THEMES[themeId];
    if (!theme) {
      console.warn(`Theme ${themeId} not found, falling back to tomorrow`);
      return loadPrismTheme('tomorrow');
    }

    // Create and load new theme
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = theme.cssUrl;
    link.id = 'prism-theme';
    link.onload = () => resolve();
    link.onerror = () => {
      console.error(`Failed to load theme: ${themeId}`);
      resolve(); // Don't block on failure
    };

    document.head.appendChild(link);
    currentThemeLink = link;
  });
}

export function getThemeBackgroundColor(themeId: string, customTheme?: any): string {
  if (themeId === 'custom' && customTheme?.backgroundColor) {
    return customTheme.backgroundColor;
  }
  return PRISM_THEMES[themeId]?.backgroundColor || '#2d3748';
}

export function getThemeTextColor(themeId: string, customTheme?: any): string {
  if (themeId === 'custom' && customTheme?.textColor) {
    return customTheme.textColor;
  }
  return PRISM_THEMES[themeId]?.textColor || '#e2e8f0';
}