import { useState, useRef } from 'react';
import { FileUpload } from '@/components/file-upload';
import { CodePreview } from '@/components/code-preview';
import { CustomizationPanel } from '@/components/customization-panel';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/components/theme-provider';
import { Code, Moon, Sun } from 'lucide-react';
import { detectLanguageFromExtension } from '@/lib/language-detector';
import type { CodeFile, CustomizationSettings } from '@shared/schema';

export default function CodeVisualizer() {
  const [currentFile, setCurrentFile] = useState<CodeFile | null>(null);
  const [currentLanguage, setCurrentLanguage] = useState<string>('javascript');
  const [settings, setSettings] = useState<CustomizationSettings>({
    theme: 'tomorrow',
    backgroundType: 'solid',
    backgroundColor: '#1E293B',
    gradientPreset: '1',
    fontFamily: 'JetBrains Mono',
    fontSize: 14,
    lineHeight: 1.5,
    showLineNumbers: true,
    showFilename: true,
    codeWrapping: false,
    padding: 20,
    imageFormat: 'png',
    imageQuality: 0.9,
    scaleFactor: 2,
  });

  const { theme, toggleTheme } = useTheme();
  const codePreviewRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = (file: CodeFile) => {
    setCurrentFile(file);
    setCurrentLanguage(file.language);
  };

  const handleLanguageChange = (language: string) => {
    if (language === 'auto' && currentFile) {
      setCurrentLanguage(detectLanguageFromExtension(currentFile.name));
    } else {
      setCurrentLanguage(language);
    }
  };

  const handleClearFile = () => {
    setCurrentFile(null);
    setCurrentLanguage('javascript');
  };

  const handleSettingsChange = (newSettings: Partial<CustomizationSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <div className="min-h-screen bg-background" dir="rtl">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 animate-fade-in">
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center animate-glow hover-lift">
                <Code className="w-6 h-6 text-primary-foreground animate-float" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground neon-text">
                  QuSnap
                </h1>
                <p className="text-sm text-muted-foreground">أداة تحويل الكود إلى صورة احترافية • بواسطة Alqudimi Technology</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={toggleTheme}
                className="p-2"
                data-testid="button-toggle-theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <FileUpload
              onFileUpload={handleFileUpload}
              currentFile={currentFile}
              onClearFile={handleClearFile}
            />
            
            <CodePreview
              ref={codePreviewRef}
              file={currentFile}
              language={currentLanguage}
              onLanguageChange={handleLanguageChange}
              settings={settings}
            />
          </div>

          {/* Customization Panel */}
          <div className="lg:col-span-1">
            <CustomizationPanel
              settings={settings}
              onSettingsChange={handleSettingsChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
