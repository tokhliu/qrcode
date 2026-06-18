import {
  encodeEmail,
  encodePhone,
  encodeSms,
  encodeText,
  encodeUrl,
  encodeVCard,
  encodeWifi,
} from './encoders';
import type { ContentType, ContentTypeDef, EncodeResult, FieldValues } from './types';

export const CONTENT_TYPES: ContentTypeDef[] = [
  {
    type: 'url',
    label: 'URL',
    icon: '🔗',
    encode: encodeUrl,
    fields: [
      {
        name: 'url',
        label: 'Website URL',
        kind: 'text',
        placeholder: 'example.com',
        required: true,
      },
    ],
  },
  {
    type: 'text',
    label: 'Text',
    icon: '📝',
    encode: encodeText,
    fields: [
      {
        name: 'text',
        label: 'Text content',
        kind: 'textarea',
        placeholder: 'Type any text…',
        required: true,
      },
    ],
  },
  {
    type: 'email',
    label: 'Email',
    icon: '✉️',
    encode: encodeEmail,
    fields: [
      { name: 'to', label: 'Recipient', kind: 'email', placeholder: 'name@example.com', required: true },
      { name: 'subject', label: 'Subject', kind: 'text', placeholder: 'Optional subject' },
      { name: 'body', label: 'Message', kind: 'textarea', placeholder: 'Optional message' },
    ],
  },
  {
    type: 'phone',
    label: 'Phone',
    icon: '📞',
    encode: encodePhone,
    fields: [
      { name: 'phone', label: 'Phone number', kind: 'tel', placeholder: '+1 555 123 4567', required: true },
    ],
  },
  {
    type: 'sms',
    label: 'SMS',
    icon: '💬',
    encode: encodeSms,
    fields: [
      { name: 'phone', label: 'Phone number', kind: 'tel', placeholder: '+1 555 123 4567', required: true },
      { name: 'message', label: 'Message', kind: 'textarea', placeholder: 'Optional message' },
    ],
  },
  {
    type: 'wifi',
    label: 'WiFi',
    icon: '📶',
    encode: encodeWifi,
    fields: [
      { name: 'ssid', label: 'Network name (SSID)', kind: 'text', placeholder: 'MyNetwork', required: true },
      { name: 'password', label: 'Password', kind: 'password', placeholder: 'Network password' },
      {
        name: 'encryption',
        label: 'Encryption',
        kind: 'select',
        default: 'WPA',
        options: [
          { value: 'WPA', label: 'WPA / WPA2 / WPA3' },
          { value: 'WEP', label: 'WEP' },
          { value: 'nopass', label: 'No password' },
        ],
      },
      { name: 'hidden', label: 'Hidden network', kind: 'checkbox', default: false },
    ],
  },
  {
    type: 'vcard',
    label: 'vCard',
    icon: '👤',
    encode: encodeVCard,
    fields: [
      { name: 'name', label: 'Full name', kind: 'text', placeholder: 'Jane Doe', required: true },
      { name: 'phone', label: 'Phone', kind: 'tel', placeholder: '+1 555 123 4567' },
      { name: 'email', label: 'Email', kind: 'email', placeholder: 'jane@example.com' },
      { name: 'org', label: 'Organization', kind: 'text', placeholder: 'Acme Inc.' },
      { name: 'url', label: 'Website', kind: 'text', placeholder: 'example.com' },
    ],
  },
];

const BY_TYPE: Record<ContentType, ContentTypeDef> = CONTENT_TYPES.reduce(
  (acc, def) => {
    acc[def.type] = def;
    return acc;
  },
  {} as Record<ContentType, ContentTypeDef>,
);

export function getContentTypeDef(type: ContentType): ContentTypeDef {
  return BY_TYPE[type];
}

/** Build the default field values for a content type. */
export function defaultValuesFor(type: ContentType): FieldValues {
  const def = BY_TYPE[type];
  const values: FieldValues = {};
  for (const field of def.fields) {
    values[field.name] = field.default ?? (field.kind === 'checkbox' ? false : '');
  }
  return values;
}

/** Encode the given values using the encoder registered for the content type. */
export function encode(type: ContentType, values: FieldValues): EncodeResult {
  return BY_TYPE[type].encode(values);
}
