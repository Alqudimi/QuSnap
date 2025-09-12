import { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload, File, X, Sparkles } from 'lucide-react';
import { detectLanguageFromExtension, getLanguageDisplayName } from '@/lib/language-detector';
import { playSound } from '@/lib/sound-effects';
import type { CodeFile } from '@shared/schema';

interface FileUploadProps {
  onFileUpload: (file: CodeFile) => void;
  currentFile?: CodeFile | null;
  onClearFile: () => void;
}

export function FileUpload({ onFileUpload, currentFile, onClearFile }: FileUploadProps) {
  const [isUploading, setIsUploading] = useState(false);

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;
    
    setIsUploading(true);
    const file = acceptedFiles[0];
    
    try {
      const content = await file.text();
      const language = detectLanguageFromExtension(file.name);
      
      const codeFile: CodeFile = {
        name: file.name,
        content,
        language,
        size: file.size,
      };
      
      onFileUpload(codeFile);
      playSound.upload();
    } catch (error) {
      console.error('Error reading file:', error);
      playSound.error();
    } finally {
      setIsUploading(false);
    }
  }, [onFileUpload]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/*': ['.js', '.jsx', '.ts', '.tsx', '.py', '.java', '.cpp', '.c', '.cs', '.html', '.css', '.scss', '.sass', '.php', '.rb', '.go', '.rs', '.swift', '.kt', '.dart', '.vue', '.svelte', '.json', '.xml', '.sql', '.sh', '.bash', '.zsh', '.ps1', '.r', '.scala', '.clj', '.hs', '.ml', '.fs', '.elm', '.lua', '.pl', '.vim']
    },
    multiple: false,
  });

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Card className="border border-border shadow-sm hover-lift animate-fade-in glass-effect">
      <CardContent className="p-6">
        {!currentFile ? (
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all duration-300 ${
              isDragActive ? 'drag-over animate-bounce-in' : 'border-border hover:border-primary hover:shadow-lg'
            }`}
            data-testid="upload-area"
          >
            <input {...getInputProps()} data-testid="file-input" />
            <div className="space-y-4 animate-slide-up">
              <div className="w-20 h-20 mx-auto rounded-full bg-primary flex items-center justify-center animate-float">
                {isUploading ? (
                  <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : isDragActive ? (
                  <Sparkles className="w-10 h-10 text-primary-foreground animate-pulse" />
                ) : (
                  <Upload className="w-10 h-10 text-primary-foreground" />
                )}
              </div>
              <div>
                <p className="text-lg font-medium text-foreground neon-text">
                  {isUploading ? 'جاري رفع الملف...' : isDragActive ? '✨ اتركه هنا!' : 'اسحب الملف هنا أو اضغط للاختيار'}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  دعم جميع لغات البرمجة (.py, .js, .cpp, .java, .html, .css وغيرها)
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-4 rounded-xl animate-slide-up glass-effect bg-secondary" data-testid="file-info">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center animate-glow">
                  <File className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <p className="font-semibold text-foreground animate-fade-in" data-testid="file-name">
                    {currentFile.name}
                  </p>
                  <p className="text-sm text-muted-foreground" data-testid="file-details">
                    {formatFileSize(currentFile.size)} • {getLanguageDisplayName(currentFile.language)}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => { onClearFile(); playSound.click(); }}
                className="text-muted-foreground hover:text-foreground hover-lift transition-all duration-200"
                data-testid="button-clear-file"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
