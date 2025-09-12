import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    Prism: any;
  }
}

export function usePrism() {
  const loaded = useRef(false);

  useEffect(() => {
    if (loaded.current) return;

    // Load Prism.js core
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/components/prism-core.min.js';
    script.onload = () => {
      // Load autoloader plugin
      const autoloader = document.createElement('script');
      autoloader.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/autoloader/prism-autoloader.min.js';
      document.head.appendChild(autoloader);

      // Load line numbers plugin
      const lineNumbers = document.createElement('script');
      lineNumbers.src = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/line-numbers/prism-line-numbers.min.js';
      document.head.appendChild(lineNumbers);

      // Load line numbers CSS
      const lineNumbersCSS = document.createElement('link');
      lineNumbersCSS.rel = 'stylesheet';
      lineNumbersCSS.href = 'https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/plugins/line-numbers/prism-line-numbers.min.css';
      document.head.appendChild(lineNumbersCSS);

      loaded.current = true;
    };
    document.head.appendChild(script);
  }, []);

  const highlightElement = (element: HTMLElement) => {
    if (window.Prism && element) {
      window.Prism.highlightElement(element);
    }
  };

  const highlightAll = () => {
    if (window.Prism) {
      window.Prism.highlightAll();
    }
  };

  return { highlightElement, highlightAll, isLoaded: loaded.current };
}
