import { toPng, toJpeg } from 'html-to-image';

export interface ExportOptions {
  format: 'png' | 'jpeg';
  quality?: number;
  scale?: number;
  filename?: string;
}

export async function exportToImage(
  element: HTMLElement,
  options: ExportOptions
): Promise<void> {
  const { format, quality = 0.9, scale = 2, filename = 'code-image' } = options;

  try {
    const exportOptions = {
      quality,
      pixelRatio: scale,
      backgroundColor: 'transparent',
      style: {
        transform: 'scale(1)',
        transformOrigin: 'top left',
      },
    };

    let dataUrl: string;
    
    if (format === 'png') {
      dataUrl = await toPng(element, exportOptions);
    } else {
      dataUrl = await toJpeg(element, { ...exportOptions, quality });
    }

    // Create download link
    const link = document.createElement('a');
    link.download = `${filename}.${format}`;
    link.href = dataUrl;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
  } catch (error) {
    console.error('Error exporting image:', error);
    throw new Error('Failed to export image. Please try again.');
  }
}

export function copyToClipboard(text: string): Promise<void> {
  return navigator.clipboard.writeText(text);
}
