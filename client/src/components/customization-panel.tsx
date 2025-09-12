import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ThemeBuilder } from '@/components/theme-builder';
import type { CustomizationSettings } from '@shared/schema';

interface CustomizationPanelProps {
  settings: CustomizationSettings;
  onSettingsChange: (settings: Partial<CustomizationSettings>) => void;
}

export function CustomizationPanel({ settings, onSettingsChange }: CustomizationPanelProps) {
  const handleBackgroundImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onSettingsChange({ backgroundImage: result });
      };
      reader.readAsDataURL(file);
    }
  };

  const gradientPresets = [
    { id: '1', label: 'Purple Blue', class: 'gradient-bg-1' },
    { id: '2', label: 'Pink Red', class: 'gradient-bg-2' },
    { id: '3', label: 'Blue Cyan', class: 'gradient-bg-3' },
    { id: '4', label: 'Green Cyan', class: 'gradient-bg-4' },
    { id: '5', label: 'Pink Yellow', class: 'gradient-bg-5' },
    { id: 'dark', label: 'Dark', class: 'bg-gray-800' },
  ];

  return (
    <div className="space-y-6">
      {/* Theme & Colors */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">الثيم والألوان</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <Label className="text-sm font-medium">ثيم الكود</Label>
              <ThemeBuilder settings={settings} onSettingsChange={onSettingsChange} />
            </div>
            <Select
              value={settings.theme}
              onValueChange={(value: any) => onSettingsChange({ theme: value })}
            >
              <SelectTrigger className="mt-2" data-testid="select-code-theme">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tomorrow">Tomorrow</SelectItem>
                <SelectItem value="dark">Dark</SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="solarized">Solarized</SelectItem>
                <SelectItem value="twilight">Twilight</SelectItem>
                <SelectItem value="coy">Coy</SelectItem>
                <SelectItem value="funky">Funky</SelectItem>
                <SelectItem value="okaidia">Okaidia</SelectItem>
                <SelectItem value="custom">مخصص</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">نوع الخلفية</Label>
            <Select
              value={settings.backgroundType}
              onValueChange={(value: any) => onSettingsChange({ backgroundType: value })}
            >
              <SelectTrigger className="mt-2" data-testid="select-background-type">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="solid">لون صلب</SelectItem>
                <SelectItem value="gradient">تدرج لوني</SelectItem>
                <SelectItem value="image">صورة مخصصة</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {settings.backgroundType === 'gradient' && (
            <div>
              <Label className="text-sm font-medium mb-2 block">تدرجات جاهزة</Label>
              <div className="grid grid-cols-3 gap-2">
                {gradientPresets.map((preset) => (
                  <Button
                    key={preset.id}
                    variant="outline"
                    className={`h-10 p-0 border-2 transition-colors ${preset.class} ${
                      settings.gradientPreset === preset.id ? 'border-primary' : 'border-transparent hover:border-primary'
                    }`}
                    onClick={() => onSettingsChange({ gradientPreset: preset.id })}
                    data-testid={`button-gradient-${preset.id}`}
                  />
                ))}
              </div>
            </div>
          )}

          {settings.backgroundType === 'solid' && (
            <div>
              <Label className="text-sm font-medium">لون الخلفية</Label>
              <Input
                type="color"
                value={settings.backgroundColor}
                onChange={(e) => onSettingsChange({ backgroundColor: e.target.value })}
                className="mt-2 h-10 cursor-pointer"
                data-testid="input-background-color"
              />
            </div>
          )}

          {settings.backgroundType === 'image' && (
            <div>
              <Label className="text-sm font-medium">رفع صورة الخلفية</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleBackgroundImageUpload}
                className="mt-2"
                data-testid="input-background-image"
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Typography */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">الخط والنص</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">نوع الخط</Label>
            <Select
              value={settings.fontFamily}
              onValueChange={(value) => onSettingsChange({ fontFamily: value })}
            >
              <SelectTrigger className="mt-2" data-testid="select-font-family">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="JetBrains Mono">JetBrains Mono</SelectItem>
                <SelectItem value="Fira Code">Fira Code</SelectItem>
                <SelectItem value="Monaco">Monaco</SelectItem>
                <SelectItem value="Consolas">Consolas</SelectItem>
                <SelectItem value="Courier New">Courier New</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label className="text-sm font-medium">حجم الخط</Label>
            <div className="flex items-center gap-3 mt-2">
              <Slider
                value={[settings.fontSize]}
                onValueChange={(value) => onSettingsChange({ fontSize: value[0] })}
                min={12}
                max={20}
                step={1}
                className="flex-1"
                data-testid="slider-font-size"
              />
              <span className="text-sm text-muted-foreground w-12">{settings.fontSize}px</span>
            </div>
          </div>

          <div>
            <Label className="text-sm font-medium">ارتفاع السطر</Label>
            <div className="flex items-center gap-3 mt-2">
              <Slider
                value={[settings.lineHeight]}
                onValueChange={(value) => onSettingsChange({ lineHeight: value[0] })}
                min={1.2}
                max={2}
                step={0.1}
                className="flex-1"
                data-testid="slider-line-height"
              />
              <span className="text-sm text-muted-foreground w-12">{settings.lineHeight}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Display Options */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">خيارات العرض</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">أرقام الأسطر</Label>
            <Switch
              checked={settings.showLineNumbers}
              onCheckedChange={(checked) => onSettingsChange({ showLineNumbers: checked })}
              data-testid="switch-line-numbers"
            />
          </div>

          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">عرض اسم الملف</Label>
            <Switch
              checked={settings.showFilename}
              onCheckedChange={(checked) => onSettingsChange({ showFilename: checked })}
              data-testid="switch-filename"
            />
          </div>

          <div className="flex items-center justify-between">
            <Label className="text-sm font-medium">التفاف النص</Label>
            <Switch
              checked={settings.codeWrapping}
              onCheckedChange={(checked) => onSettingsChange({ codeWrapping: checked })}
              data-testid="switch-code-wrapping"
            />
          </div>

          <div>
            <Label className="text-sm font-medium">المسافة الداخلية</Label>
            <div className="flex items-center gap-3 mt-2">
              <Slider
                value={[settings.padding]}
                onValueChange={(value) => onSettingsChange({ padding: value[0] })}
                min={16}
                max={48}
                step={4}
                className="flex-1"
                data-testid="slider-padding"
              />
              <span className="text-sm text-muted-foreground w-12">{settings.padding}px</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Export Settings */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-base">إعدادات التصدير</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <Label className="text-sm font-medium">صيغة الصورة</Label>
            <Select
              value={settings.imageFormat}
              onValueChange={(value: any) => onSettingsChange({ imageFormat: value })}
            >
              <SelectTrigger className="mt-2" data-testid="select-image-format">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="png">PNG (شفاف)</SelectItem>
                <SelectItem value="jpeg">JPEG (أصغر حجماً)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {settings.imageFormat === 'jpeg' && (
            <div>
              <Label className="text-sm font-medium">جودة الصورة</Label>
              <div className="flex items-center gap-3 mt-2">
                <Slider
                  value={[settings.imageQuality]}
                  onValueChange={(value) => onSettingsChange({ imageQuality: value[0] })}
                  min={0.1}
                  max={1}
                  step={0.1}
                  className="flex-1"
                  data-testid="slider-image-quality"
                />
                <span className="text-sm text-muted-foreground w-12">
                  {Math.round(settings.imageQuality * 100)}%
                </span>
              </div>
            </div>
          )}

          <div>
            <Label className="text-sm font-medium">دقة الصورة</Label>
            <Select
              value={settings.scaleFactor.toString()}
              onValueChange={(value) => onSettingsChange({ scaleFactor: parseInt(value) })}
            >
              <SelectTrigger className="mt-2" data-testid="select-scale-factor">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">عادية (1x)</SelectItem>
                <SelectItem value="2">عالية (2x)</SelectItem>
                <SelectItem value="3">فائقة (3x)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
