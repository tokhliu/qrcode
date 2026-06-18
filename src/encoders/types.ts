export type ContentType =
  | 'url'
  | 'text'
  | 'email'
  | 'phone'
  | 'sms'
  | 'wifi'
  | 'vcard';

export type FieldValue = string | boolean;
export type FieldValues = Record<string, FieldValue>;

/** Validation / hint errors keyed by field name. Non-blocking. */
export type FieldErrors = Record<string, string>;

export interface EncodeResult {
  /** The QR payload string. Empty when nothing valid to encode. */
  payload: string;
  /** Field-level errors / hints. */
  errors: FieldErrors;
  /** Whether a real QR should be rendered (true) or a placeholder shown. */
  isValid: boolean;
}

export type FieldKind = 'text' | 'textarea' | 'email' | 'tel' | 'password' | 'select' | 'checkbox';

export interface FieldOption {
  value: string;
  label: string;
}

export interface FieldDef {
  name: string;
  label: string;
  kind: FieldKind;
  placeholder?: string;
  required?: boolean;
  options?: FieldOption[];
  /** Default value used when the field is first shown. */
  default?: FieldValue;
}

export interface ContentTypeDef {
  type: ContentType;
  label: string;
  /** Short emoji/glyph used as the tab icon. */
  icon: string;
  fields: FieldDef[];
  encode: (values: FieldValues) => EncodeResult;
}
