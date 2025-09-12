import { useEffect, useRef, forwardRef, useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Copy, Download, Code, Sparkles } from 'lucide-react';
import { usePrism } from '@/hooks/use-prism';
import { getLanguageDisplayName } from '@/lib/language-detector';
import { exportToImage, copyToClipboard } from '@/lib/image-export';
import { useToast } from '@/hooks/use-toast';
import { loadPrismTheme, getThemeBackgroundColor, getThemeTextColor } from '@/lib/theme-manager';
import { playSound } from '@/lib/sound-effects';
import type { CodeFile, CustomizationSettings } from '@shared/schema';

interface CodePreviewProps {
  file?: CodeFile | null;
  language: string;
  onLanguageChange: (language: string) => void;
  settings: CustomizationSettings;
}

export const CodePreview = forwardRef<HTMLDivElement, CodePreviewProps>(
  ({ file, language, onLanguageChange, settings }, ref) => {
    const codeRef = useRef<HTMLElement>(null);
    const { highlightElement } = usePrism();
    const { toast } = useToast();
    const [isThemeLoading, setIsThemeLoading] = useState(false);

    // Load theme when settings.theme changes
    useEffect(() => {
      const loadTheme = async () => {
        setIsThemeLoading(true);
        try {
          await loadPrismTheme(settings.theme);
        } catch (error) {
          console.error('Failed to load theme:', error);
        } finally {
          setIsThemeLoading(false);
        }
      };
      loadTheme();
    }, [settings.theme]);

    useEffect(() => {
      if (codeRef.current && file?.content && !isThemeLoading) {
        // Set language class
        codeRef.current.className = `language-${language}`;
        if (settings.showLineNumbers) {
          codeRef.current.classList.add('line-numbers');
        } else {
          codeRef.current.classList.remove('line-numbers');
        }
        
        // Apply custom theme CSS if using custom theme
        if (settings.theme === 'custom' && settings.customTheme) {
          applyCustomThemeStyles();
        } else {
          removeCustomThemeStyles();
        }
        
        // Small delay to ensure theme CSS is applied
        setTimeout(() => {
          highlightElement(codeRef.current!);
        }, 100);
      }
    }, [file?.content, language, settings.showLineNumbers, settings.theme, settings.customTheme, highlightElement, isThemeLoading]);

    const applyCustomThemeStyles = () => {
      if (!settings.customTheme) return;
      
      const styleId = 'custom-theme-styles';
      let styleElement = document.getElementById(styleId) as HTMLStyleElement;
      
      if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = styleId;
        document.head.appendChild(styleElement);
      }
      
      // Validate and sanitize colors
      const sanitizeColor = (color: string): string => {
        const colorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})|rgb\([\d,\s]+\)|rgba\([\d,\s.]+\)|hsl\([\d,\s%]+\)|hsla\([\d,\s%.,]+\)$/;
        return colorRegex.test(color.trim()) ? color.trim() : '#ffffff';
      };
      
      const theme = settings.customTheme;
      const css = `
        .export-canvas .token.keyword, .export-canvas .token.class-name { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .export-canvas .token.string, .export-canvas .token.attr-value { color: ${sanitizeColor(theme.stringColor)} !important; }
        .export-canvas .token.comment, .export-canvas .token.prolog, .export-canvas .token.doctype { color: ${sanitizeColor(theme.commentColor)} !important; }
        .export-canvas .token.number, .export-canvas .token.boolean { color: ${sanitizeColor(theme.numberColor)} !important; }
        .export-canvas .token.operator, .export-canvas .token.punctuation { color: ${sanitizeColor(theme.operatorColor)} !important; }
        .export-canvas .token.function, .export-canvas .token.builtin { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .export-canvas .token.property, .export-canvas .token.tag, .export-canvas .token.selector { color: ${sanitizeColor(theme.stringColor)} !important; }
        .export-canvas .token.attr-name { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .export-canvas .token.regex, .export-canvas .token.important { color: ${sanitizeColor(theme.numberColor)} !important; }
        .language-${language} .token.keyword, .language-${language} .token.class-name { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .language-${language} .token.string, .language-${language} .token.attr-value { color: ${sanitizeColor(theme.stringColor)} !important; }
        .language-${language} .token.comment, .language-${language} .token.prolog, .language-${language} .token.doctype { color: ${sanitizeColor(theme.commentColor)} !important; }
        .language-${language} .token.number, .language-${language} .token.boolean { color: ${sanitizeColor(theme.numberColor)} !important; }
        .language-${language} .token.operator, .language-${language} .token.punctuation { color: ${sanitizeColor(theme.operatorColor)} !important; }
        .language-${language} .token.function, .language-${language} .token.builtin { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .language-${language} .token.property, .language-${language} .token.tag, .language-${language} .token.selector { color: ${sanitizeColor(theme.stringColor)} !important; }
        .language-${language} .token.attr-name { color: ${sanitizeColor(theme.keywordColor)} !important; }
        .language-${language} .token.regex, .language-${language} .token.important { color: ${sanitizeColor(theme.numberColor)} !important; }
      `;
      
      styleElement.textContent = css;
    };

    const removeCustomThemeStyles = () => {
      const styleElement = document.getElementById('custom-theme-styles');
      if (styleElement) {
        styleElement.remove();
      }
    };

    const handleCopyCode = async () => {
      if (!file?.content) return;
      
      try {
        await copyToClipboard(file.content);
        playSound.success();
        toast({
          title: "تم نسخ الكود",
          description: "تم نسخ الكود إلى الحافظة بنجاح",
        });
      } catch (error) {
        playSound.error();
        toast({
          title: "خطأ في النسخ",
          description: "فشل في نسخ الكود. حاول مرة أخرى.",
          variant: "destructive",
        });
      }
    };

    const handleExportImage = async () => {
      if (!ref || !('current' in ref) || !ref.current) return;
      
      try {
        await exportToImage(ref.current, {
          format: settings.imageFormat,
          quality: settings.imageQuality,
          scale: settings.scaleFactor,
          filename: file?.name ? `${file.name.split('.')[0]}-code` : 'code-image',
        });
        
        playSound.export();
        toast({
          title: "تم تصدير الصورة",
          description: "تم حفظ الصورة بنجاح",
        });
      } catch (error) {
        playSound.error();
        toast({
          title: "خطأ في التصدير",
          description: "فشل في تصدير الصورة. حاول مرة أخرى.",
          variant: "destructive",
        });
      }
    };

    const getBackgroundStyle = () => {
      const styles: React.CSSProperties = {
        padding: `${settings.padding}px`,
        fontFamily: settings.fontFamily,
        fontSize: `${settings.fontSize}px`,
        lineHeight: settings.lineHeight,
      };

      // Apply custom theme if selected
      if (settings.theme === 'custom' && settings.customTheme) {
        styles.backgroundColor = settings.customTheme.backgroundColor;
        styles.color = settings.customTheme.textColor;
      } else {
        // For preset themes, use theme defaults or custom background settings
        const themeBackgroundColor = getThemeBackgroundColor(settings.theme);
        const themeTextColor = getThemeTextColor(settings.theme);
        
        switch (settings.backgroundType) {
          case 'solid':
            styles.backgroundColor = settings.backgroundColor;
            styles.color = themeTextColor;
            break;
          case 'gradient':
            if (settings.gradientPreset) {
              styles.background = getGradientBackground(settings.gradientPreset);
              styles.color = themeTextColor;
            }
            break;
          case 'image':
            if (settings.backgroundImage) {
              styles.backgroundImage = `url(${settings.backgroundImage})`;
              styles.backgroundSize = 'cover';
              styles.backgroundPosition = 'center';
              styles.backgroundRepeat = 'no-repeat';
              styles.color = themeTextColor;
            }
            break;
        }
      }

      return styles;
    };

    const getGradientBackground = (preset: string): string => {
      const gradients: Record<string, string> = {
        '1': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        '2': 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        '3': 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        '4': 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        '5': 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'dark': '#2d3748',
      };
      return gradients[preset] || gradients['1'];
    };

    const availableLanguages = [
      { value: 'auto', label: 'تحديد تلقائي' },
      { value: 'javascript', label: 'JavaScript' },
      { value: 'typescript', label: 'TypeScript' },
      { value: 'python', label: 'Python' },
      { value: 'java', label: 'Java' },
      { value: 'cpp', label: 'C++' },
      { value: 'c', label: 'C' },
      { value: 'csharp', label: 'C#' },
      { value: 'html', label: 'HTML' },
      { value: 'css', label: 'CSS' },
      { value: 'php', label: 'PHP' },
      { value: 'ruby', label: 'Ruby' },
      { value: 'go', label: 'Go' },
      { value: 'rust', label: 'Rust' },
      { value: 'swift', label: 'Swift' },
      { value: 'kotlin', label: 'Kotlin' },
    ];

    return (
      <Card className="border border-border shadow-sm hover-lift animate-fade-in glass-effect">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="w-5 h-5 animate-pulse" style={{ color: 'var(--primary)' }} />
              معاينة الكود
            </h3>
            <div className="flex items-center gap-3">
              <Select value={language} onValueChange={(value) => { onLanguageChange(value); playSound.themeChange(); }}>
                <SelectTrigger className="w-48 hover-lift" data-testid="language-select">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableLanguages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => { handleCopyCode(); playSound.click(); }}
                disabled={!file}
                className="flex items-center gap-2 hover-lift animate-gradient"
                data-testid="button-copy-code"
                style={{ background: !file ? undefined : 'var(--secondary)' }}
              >
                <Copy className="w-4 h-4" />
                نسخ النص
              </Button>
              
              <Button
                size="sm"
                onClick={() => { handleExportImage(); playSound.click(); }}
                disabled={!file}
                className="flex items-center gap-2 hover-lift animate-glow"
                data-testid="button-export-image"
                style={{ background: !file ? undefined : 'var(--primary)' }}
              >
                <Download className="w-4 h-4" />
                حفظ كصورة
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-6">
          {file ? (
            <div
              ref={ref}
              className="export-canvas rounded-lg overflow-hidden"
              style={getBackgroundStyle()}
              data-testid="code-preview"
            >
              {settings.showFilename && (
                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-gray-600/50">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <span className="text-gray-300 text-sm font-mono" data-testid="display-filename">
                    {file.name}
                  </span>
                </div>
              )}
              
              <pre
                className="language-code"
                style={{
                  margin: 0,
                  background: 'none',
                  padding: 0,
                  whiteSpace: settings.codeWrapping ? 'pre-wrap' : 'pre',
                  overflow: settings.codeWrapping ? 'visible' : 'auto',
                }}
              >
                <code
                  ref={codeRef}
                  className={`language-${language}`}
                  data-testid="code-content"
                >
                  {file.content}
                </code>
              </pre>
            </div>
          ) : (
            <div className="text-center py-12" data-testid="empty-code-state">
              <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
                <Code className="w-8 h-8 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">قم برفع ملف كود لبدء المعاينة</p>
            </div>
          )}
        </CardContent>
      </Card>
    );
  }
);

CodePreview.displayName = 'CodePreview';
