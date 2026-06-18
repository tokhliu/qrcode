import { CONTENT_TYPES } from '../encoders';
import { useQRStore } from '../state/store';

export function ContentTypeTabs() {
  const contentType = useQRStore((s) => s.contentType);
  const setContentType = useQRStore((s) => s.setContentType);

  return (
    <div className="flex flex-wrap gap-2">
      {CONTENT_TYPES.map((def) => {
        const active = def.type === contentType;
        return (
          <button
            key={def.type}
            type="button"
            onClick={() => setContentType(def.type)}
            aria-pressed={active}
            className={['chip flex items-center gap-1.5', active ? 'chip-active' : ''].join(' ')}
          >
            <span aria-hidden>{def.icon}</span>
            {def.label}
          </button>
        );
      })}
    </div>
  );
}
