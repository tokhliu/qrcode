import { create } from 'zustand';
import type { ContentType, FieldValue, FieldValues } from '../encoders';
import { defaultValuesFor } from '../encoders';
import { DEFAULT_STYLE, type QRStyle } from './types';

interface QRState {
  contentType: ContentType;
  /** Field values keyed by content type, so switching types preserves prior input. */
  valuesByType: Record<string, FieldValues>;
  style: QRStyle;
  exportSize: number;

  setContentType: (type: ContentType) => void;
  setField: (name: string, value: FieldValue) => void;
  setStyle: (patch: Partial<QRStyle>) => void;
  setExportSize: (size: number) => void;
  resetStyle: () => void;
}

export const useQRStore = create<QRState>((set) => ({
  contentType: 'url',
  valuesByType: { url: defaultValuesFor('url') },
  style: { ...DEFAULT_STYLE },
  exportSize: 512,

  setContentType: (type) =>
    set((state) => ({
      contentType: type,
      valuesByType: state.valuesByType[type]
        ? state.valuesByType
        : { ...state.valuesByType, [type]: defaultValuesFor(type) },
    })),

  setField: (name, value) =>
    set((state) => ({
      valuesByType: {
        ...state.valuesByType,
        [state.contentType]: {
          ...(state.valuesByType[state.contentType] ?? defaultValuesFor(state.contentType)),
          [name]: value,
        },
      },
    })),

  setStyle: (patch) => set((state) => ({ style: { ...state.style, ...patch } })),

  setExportSize: (size) => set({ exportSize: size }),

  resetStyle: () => set({ style: { ...DEFAULT_STYLE } }),
}));

/** Selector: current field values for the active content type. */
export function useCurrentValues(): FieldValues {
  return useQRStore((s) => s.valuesByType[s.contentType] ?? defaultValuesFor(s.contentType));
}
