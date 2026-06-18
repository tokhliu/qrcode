import { useRef, useState } from 'react';
import { encode } from '../encoders';
import { useCurrentValues, useQRStore } from '../state/store';
import type { ExportFormat } from '../state/types';
import { useQRCode } from '../lib/useQRCode';
import { useDebounced } from '../lib/useDebounced';
import { exportQR } from '../lib/export';

const PREVIEW_SIZE = 300;
const SIZE_PRESETS = [256, 512, 1024, 2048];

export function PreviewPanel() {
  const contentType = useQRStore((s) => s.contentType);
  const style = useQRStore((s) => s.style);
  const exportSize = useQRStore((s) => s.exportSize);
  const setExportSize = useQRStore((s) => s.setExportSize);
  const values = useCurrentValues();

  const { payload, isValid } = encode(contentType, values);
  const debouncedData = useDebounced(payload, 200);

  const containerRef = useRef<HTMLDivElement>(null);
  useQRCode(containerRef, {
    data: isValid ? debouncedData : ' ',
    style,
    size: PREVIEW_SIZE,
  });

  const [busy, setBusy] = useState<ExportFormat | null>(null);

  const handleDownload = async (format: ExportFormat) => {
    if (!isValid) return;
    setBusy(format);
    try {
      await exportQR({ data: payload, style, size: exportSize, format });
    } catch (err) {
      console.error(err);
      alert('Sorry, the download failed. Please try again.');
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Preview surface */}
      <div className="flex justify-center">
        <div
          className={[
            'relative rounded-[var(--r)] border border-line p-4',
            style.transparentBg ? 'bg-checker' : 'bg-white',
          ].join(' ')}
        >
          <div
            ref={containerRef}
            className={isValid ? '' : 'pointer-events-none opacity-0'}
            style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
          />
          {!isValid && (
            <div
              className="absolute inset-4 flex flex-col items-center justify-center rounded-[7px] border border-dashed border-line text-center text-ink-faint"
              style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
            >
              <span className="text-3xl text-ink-faint" aria-hidden>
                ▦
              </span>
              <p className="mt-2 px-6 font-mono text-[0.78rem]">
                Fill in the fields to generate your QR code.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Size selector */}
      <div className="space-y-1.5">
        <span className="field-label">Download size</span>
        <div className="flex flex-wrap items-center gap-1.5">
          {SIZE_PRESETS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setExportSize(s)}
              className={['chip', s === exportSize ? 'chip-active' : ''].join(' ')}
            >
              {s}px
            </button>
          ))}
          <input
            type="number"
            min={64}
            max={4096}
            step={64}
            value={exportSize}
            onChange={(e) => setExportSize(Math.min(4096, Math.max(64, Number(e.target.value) || 0)))}
            className="!w-24 !py-1.5 text-xs"
            aria-label="Custom size in pixels"
          />
        </div>
      </div>

      {/* Download buttons */}
      <div className="grid grid-cols-3 gap-2">
        {(['png', 'svg', 'jpeg'] as ExportFormat[]).map((format) => (
          <button
            key={format}
            type="button"
            disabled={!isValid || busy !== null}
            onClick={() => handleDownload(format)}
            className="btn-amber"
          >
            {busy === format ? '···' : format === 'jpeg' ? 'JPG' : format.toUpperCase()}
          </button>
        ))}
      </div>
      <p className="text-center font-mono text-[0.68rem] tracking-[0.06em] text-ink-faint">
        Rendered entirely in your browser — nothing is uploaded.
      </p>
    </div>
  );
}
