import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Palette, Save, Download, Upload } from 'lucide-react';
import type { CustomizationSettings } from '@shared/schema';

interface ThemeBuilderProps {
  settings: CustomizationSettings;
  onSettingsChange: (settings: Partial<CustomizationSettings>) => void;
}

export function ThemeBuilder({ settings, onSettingsChange }: ThemeBuilderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [themeName, setThemeName] = useState('');
  
  const defaultCustomTheme = {
    backgroundColor: '#2d3748',
    textColor: '#e2e8f0',
    keywordColor: '#81c7d6',
    stringColor: '#a6e3a1',
    commentColor: '#6c7d8a',
    numberColor: '#f9c74f',
    operatorColor: '#f8f8f2',
    punctuationColor: '#f8f8f2',
  };

  const customTheme = settings.customTheme || defaultCustomTheme;

  const handleColorChange = (property: keyof typeof customTheme, color: string) => {
    const newCustomTheme = { ...customTheme, [property]: color };
    onSettingsChange({ 
      customTheme: newCustomTheme,
      theme: 'custom',
      backgroundColor: property === 'backgroundColor' ? color : settings.backgroundColor
    });
  };

  const exportTheme = () => {
    const themeData = {
      name: themeName || 'Custom Theme',
      theme: customTheme,
      createdAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(themeData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${themeName || 'custom-theme'}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const importTheme = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const themeData = JSON.parse(e.target?.result as string);
        if (themeData.theme) {
          onSettingsChange({ 
            customTheme: themeData.theme,
            theme: 'custom',
            backgroundColor: themeData.theme.backgroundColor
          });
          setThemeName(themeData.name || 'Imported Theme');
        }
      } catch (error) {
        console.error('Error importing theme:', error);
      }
    };
    reader.readAsText(file);
  };

  const presetThemes = [
    { id: 'tomorrow', name: 'Tomorrow', colors: { bg: '#2d3748', text: '#e2e8f0' } },
    { id: 'dark', name: 'Dark', colors: { bg: '#2d3748', text: '#e2e8f0' } },
    { id: 'light', name: 'Light', colors: { bg: '#ffffff', text: '#24292e' } },
    { id: 'solarized', name: 'Solarized', colors: { bg: '#fdf6e3', text: '#586e75' } },
    { id: 'twilight', name: 'Twilight', colors: { bg: '#141414', text: '#f7f3ff' } },
    { id: 'coy', name: 'Coy', colors: { bg: '#fdfdfd', text: '#5e6687' } },
    { id: 'funky', name: 'Funky', colors: { bg: '#000000', text: '#ffffff' } },
    { id: 'okaidia', name: 'Okaidia', colors: { bg: '#272822', text: '#f8f8f2' } },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2" data-testid="button-theme-builder">
          <Palette className="w-4 h-4" />
          منشئ الثيمات
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            منشئ الثيمات المخصصة
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Preset Themes */}
          <div>
            <Label className="text-lg font-semibold mb-4 block">الثيمات الجاهزة</Label>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {presetThemes.map((theme) => (
                <Button
                  key={theme.id}
                  variant={settings.theme === theme.id ? "default" : "outline"}
                  className="h-16 flex-col gap-2 p-3"
                  onClick={() => onSettingsChange({ theme: theme.id as any, backgroundColor: theme.colors.bg })}
                  data-testid={`button-preset-${theme.id}`}
                >
                  <div 
                    className="w-8 h-4 rounded border"
                    style={{ backgroundColor: theme.colors.bg, border: `1px solid ${theme.colors.text}` }}
                  />
                  <span className="text-xs">{theme.name}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Custom Theme Builder */}
          <div>
            <Label className="text-lg font-semibold mb-4 block">الثيم المخصص</Label>
            <div className="space-y-4">
              <div>
                <Label className="text-sm font-medium">اسم الثيم</Label>
                <Input
                  value={themeName}
                  onChange={(e) => setThemeName(e.target.value)}
                  placeholder="ثيمي المخصص"
                  className="mt-1"
                  data-testid="input-theme-name"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium">لون الخلفية</Label>
                  <Input
                    type="color"
                    value={customTheme.backgroundColor}
                    onChange={(e) => handleColorChange('backgroundColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-background"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">لون النص</Label>
                  <Input
                    type="color"
                    value={customTheme.textColor}
                    onChange={(e) => handleColorChange('textColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-text"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">الكلمات المحجوزة</Label>
                  <Input
                    type="color"
                    value={customTheme.keywordColor}
                    onChange={(e) => handleColorChange('keywordColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-keyword"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">النصوص</Label>
                  <Input
                    type="color"
                    value={customTheme.stringColor}
                    onChange={(e) => handleColorChange('stringColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-string"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">التعليقات</Label>
                  <Input
                    type="color"
                    value={customTheme.commentColor}
                    onChange={(e) => handleColorChange('commentColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-comment"
                  />
                </div>
                
                <div>
                  <Label className="text-sm font-medium">الأرقام</Label>
                  <Input
                    type="color"
                    value={customTheme.numberColor}
                    onChange={(e) => handleColorChange('numberColor', e.target.value)}
                    className="mt-1 h-10 cursor-pointer"
                    data-testid="color-number"
                  />
                </div>
              </div>

              {/* Theme Actions */}
              <div className="flex gap-3 pt-4">
                <Button
                  onClick={exportTheme}
                  className="flex items-center gap-2"
                  data-testid="button-export-theme"
                >
                  <Download className="w-4 h-4" />
                  تصدير الثيم
                </Button>
                
                <div className="relative">
                  <Button
                    variant="outline"
                    className="flex items-center gap-2"
                    onClick={() => document.getElementById('theme-import')?.click()}
                    data-testid="button-import-theme"
                  >
                    <Upload className="w-4 h-4" />
                    استيراد ثيم
                  </Button>
                  <input
                    id="theme-import"
                    type="file"
                    accept=".json"
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    onChange={importTheme}
                    data-testid="input-import-theme"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="mt-6">
          <Label className="text-lg font-semibold mb-4 block">معاينة الثيم</Label>
          <Card className="p-4" style={{ backgroundColor: customTheme.backgroundColor }}>
            <pre className="text-sm" style={{ color: customTheme.textColor, direction: 'ltr' }}>
              <code>
                <span style={{ color: customTheme.keywordColor }}>function</span>{' '}
                <span style={{ color: customTheme.textColor }}>hello</span>
                <span style={{ color: customTheme.punctuationColor }}>(</span>
                <span style={{ color: customTheme.textColor }}>name</span>
                <span style={{ color: customTheme.punctuationColor }}>)</span>{' '}
                <span style={{ color: customTheme.punctuationColor }}>{'{'}</span>
                {'\n  '}
                <span style={{ color: customTheme.commentColor }}>// This is a comment</span>
                {'\n  '}
                <span style={{ color: customTheme.keywordColor }}>const</span>{' '}
                <span style={{ color: customTheme.textColor }}>greeting</span>{' '}
                <span style={{ color: customTheme.operatorColor }}>=</span>{' '}
                <span style={{ color: customTheme.stringColor }}>"Hello, "</span>{' '}
                <span style={{ color: customTheme.operatorColor }}>+</span>{' '}
                <span style={{ color: customTheme.textColor }}>name</span>
                <span style={{ color: customTheme.punctuationColor }}>;</span>
                {'\n  '}
                <span style={{ color: customTheme.keywordColor }}>return</span>{' '}
                <span style={{ color: customTheme.textColor }}>greeting</span>
                <span style={{ color: customTheme.punctuationColor }}>;</span>
                {'\n'}
                <span style={{ color: customTheme.punctuationColor }}>{'}'}</span>
              </code>
            </pre>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}