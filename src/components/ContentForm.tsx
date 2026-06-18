import { encode, getContentTypeDef, type FieldDef } from '../encoders';
import { useCurrentValues, useQRStore } from '../state/store';

export function ContentForm() {
  const contentType = useQRStore((s) => s.contentType);
  const setField = useQRStore((s) => s.setField);
  const values = useCurrentValues();
  const def = getContentTypeDef(contentType);

  // Errors only matter once the user has typed something in the field.
  const { errors } = encode(contentType, values);

  return (
    <div className="space-y-4">
      {def.fields.map((field) => (
        <FieldRow
          key={field.name}
          field={field}
          value={values[field.name]}
          error={touched(values[field.name]) ? errors[field.name] : undefined}
          onChange={(v) => setField(field.name, v)}
        />
      ))}
    </div>
  );
}

function touched(value: unknown): boolean {
  if (typeof value === 'string') return value.trim().length > 0;
  return false;
}

interface FieldRowProps {
  field: FieldDef;
  value: string | boolean;
  error?: string;
  onChange: (value: string | boolean) => void;
}

function FieldRow({ field, value, error, onChange }: FieldRowProps) {
  if (field.kind === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-2 font-mono text-[0.8rem] text-ink-dim">
        <input
          type="checkbox"
          checked={value === true}
          onChange={(e) => onChange(e.target.checked)}
          className="h-4 w-4 accent-amber"
        />
        {field.label}
      </label>
    );
  }

  return (
    <div className="space-y-1">
      <label className="field-label">
        {field.label}
        {field.required && <span className="ml-1 text-amber">*</span>}
      </label>

      {field.kind === 'textarea' ? (
        <textarea
          rows={3}
          value={String(value ?? '')}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
          className="resize-y"
        />
      ) : field.kind === 'select' ? (
        <select value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={field.kind === 'password' ? 'text' : field.kind}
          value={String(value ?? '')}
          placeholder={field.placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {error && <p className="hint-err">{error}</p>}
    </div>
  );
}
