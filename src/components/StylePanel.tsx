import { useRef } from 'react';
import { useQRStore } from '../state/store';
import type { CornerSquareType, DotType, ErrorCorrectionLevel } from '../state/types';
import { isLowContrast } from '../lib/contrast';

const DOT_TYPES: { value: DotType; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'dots', label: 'Dots' },
  { value: 'classy', label: 'Classy' },
  { value: 'classy-rounded', label: 'Classy round' },
  { value: 'extra-rounded', label: 'Extra round' },
];

const EYE_TYPES: { value: CornerSquareType; label: string }[] = [
  { value: 'square', label: 'Square' },
  { value: 'dot', label: 'Dot' },
  { value: 'extra-rounded', label: 'Rounded' },
];

const EC_LEVELS: { value: ErrorCorrectionLevel; label: string }[] = [
  { value: 'L', label: 'L · 7%' },
  { value: 'M', label: 'M · 15%' },
  { value: 'Q', label: 'Q · 25%' },
  { value: 'H', label: 'H · 30%' },
];

const PRESET_COLORS = ['#0a0b0d', '#e8e6df', '#ffb24d', '#7fd6a3', '#ff7a6b', '#5aa0ff', '#c08bff'];

export function StylePanel() {
  const style = useQRStore((s) => s.style);
  const setStyle = useQRStore((s) => s.setStyle);
  const resetStyle = useQRStore((s) => s.resetStyle);
  const fileRef = useRef<HTMLInputElement>(null);

  const lowContrast = !style.transparentBg && isLowContrast(style.fgColor, style.bgColor);
  const logoForcesH = !!style.logoDataUrl && style.errorCorrection !== 'H';

  const onLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setStyle({ logoDataUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <span className="field-label !mb-0">Appearance</span>
        <button type="button" onClick={resetStyle} className="ghost">
          Reset
        </button>
      </div>

      {/* Colors */}
      <div className="grid grid-cols-2 gap-4">
        <ColorControl
          label="Foreground"
          value={style.fgColor}
          onChange={(c) => setStyle({ fgColor: c })}
        />
        <ColorControl
          label="Background"
          value={style.bgColor}
          disabled={style.transparentBg}
          onChange={(c) => setStyle({ bgColor: c })}
        />
      </div>

      <label className="flex cursor-pointer items-center gap-2 font-mono text-[0.8rem] text-ink-dim">
        <input
          type="checkbox"
          checked={style.transparentBg}
          onChange={(e) => setStyle({ transparentBg: e.target.checked })}
          className="h-4 w-4 accent-amber"
        />
        Transparent background
      </label>

      {lowContrast && (
        <div className="warn">
          <span aria-hidden>⚠</span>
          <span>Low contrast between colors — this code may not scan reliably.</span>
        </div>
      )}

      <Segmented
        label="Dot style"
        value={style.dotType}
        options={DOT_TYPES}
        onChange={(v) => setStyle({ dotType: v })}
      />

      <Segmented
        label="Corner (eye) style"
        value={style.cornerSquareType}
        options={EYE_TYPES}
        onChange={(v) => setStyle({ cornerSquareType: v })}
      />

      <Segmented
        label="Error correction"
        value={style.errorCorrection}
        options={EC_LEVELS}
        onChange={(v) => setStyle({ errorCorrection: v })}
      />
      {logoForcesH && (
        <p className="-mt-2 hint-dim">
          Logo present → level <span className="text-amber">H</span> enforced for reliable scanning.
        </p>
      )}

      {/* Logo */}
      <div className="space-y-2">
        <span className="field-label">Center logo</span>
        <div className="flex items-center gap-2">
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            onChange={onLogoChange}
            className="hidden"
          />
          <button type="button" onClick={() => fileRef.current?.click()} className="chip">
            {style.logoDataUrl ? 'Replace logo' : 'Upload logo'}
          </button>
          {style.logoDataUrl && (
            <>
              <img
                src={style.logoDataUrl}
                alt="logo preview"
                className="h-8 w-8 rounded object-contain ring-1 ring-line"
              />
              <button
                type="button"
                onClick={() => {
                  setStyle({ logoDataUrl: null });
                  if (fileRef.current) fileRef.current.value = '';
                }}
                className="ghost ghost-danger"
              >
                Remove
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ColorControl({
  label,
  value,
  disabled,
  onChange,
}: {
  label: string;
  value: string;
  disabled?: boolean;
  onChange: (c: string) => void;
}) {
  return (
    <div className={disabled ? 'opacity-40' : ''}>
      <span className="field-label">{label}</span>
      <div className="flex items-center gap-2">
        <input
          type="color"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="!h-9 !w-9 cursor-pointer !rounded-md !p-1"
        />
        <input
          type="text"
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          className="!w-24 !py-1.5 text-xs uppercase"
        />
      </div>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {PRESET_COLORS.map((c) => (
          <button
            key={c}
            type="button"
            disabled={disabled}
            onClick={() => onChange(c)}
            style={{ backgroundColor: c }}
            className="h-5 w-5 rounded-full ring-1 ring-line transition hover:scale-110"
            aria-label={`Use ${c}`}
          />
        ))}
      </div>
    </div>
  );
}

function Segmented<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="space-y-1.5">
      <span className="field-label">{label}</span>
      <div className="flex flex-wrap gap-1.5">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={['chip', opt.value === value ? 'chip-active' : ''].join(' ')}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
