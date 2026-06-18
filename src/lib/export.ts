import QRCodeStyling from 'qr-code-styling';
import type { ExportFormat, QRStyle } from '../state/types';
import { buildQROptions } from './qrOptions';

const EXT: Record<ExportFormat, string> = { png: 'png', jpeg: 'jpg', svg: 'svg' };

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  // Revoke on next tick so the download has a chance to start.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

interface ExportArgs {
  data: string;
  style: QRStyle;
  size: number;
  format: ExportFormat;
  filename?: string;
}

/**
 * Generate the QR at the requested export size/format entirely client-side and
 * download it. JPG forces an opaque background since the format has no alpha.
 */
export async function exportQR({ data, style, size, format, filename }: ExportArgs): Promise<void> {
  const isSvg = format === 'svg';
  const options = buildQROptions({
    data,
    style,
    size,
    type: isSvg ? 'svg' : 'canvas',
    opaqueBackground: format === 'jpeg',
  });

  const qr = new QRCodeStyling(options);
  const raw = await qr.getRawData(format);
  if (!raw) throw new Error('Failed to render QR for export.');

  const blob =
    raw instanceof Blob
      ? raw
      : new Blob([raw as BlobPart], { type: isSvg ? 'image/svg+xml' : `image/${format}` });

  triggerDownload(blob, filename ?? `qr-code.${EXT[format]}`);
}
