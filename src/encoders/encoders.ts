import type { EncodeResult, FieldErrors, FieldValues } from './types';

const str = (v: FieldValues[string] | undefined): string =>
  typeof v === 'string' ? v : v === undefined ? '' : String(v);

const bool = (v: FieldValues[string] | undefined): boolean => v === true || v === 'true';

const empty: EncodeResult = { payload: '', errors: {}, isValid: false };

/** Basic email shape check: something@something.something-ish */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const hasScheme = (s: string): boolean => /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(s);

/** Escape characters that are special inside a WIFI: payload. */
const escapeWifi = (s: string): string => s.replace(/([\\;,:"])/g, '\\$1');

/** Escape characters that are special inside vCard values. */
const escapeVCard = (s: string): string =>
  s.replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/,/g, '\\,').replace(/;/g, '\\;');

export function encodeUrl(values: FieldValues): EncodeResult {
  const raw = str(values.url).trim();
  if (!raw) return { ...empty, errors: { url: 'Enter a URL.' } };
  const payload = hasScheme(raw) ? raw : `https://${raw}`;
  return { payload, errors: {}, isValid: true };
}

export function encodeText(values: FieldValues): EncodeResult {
  const text = str(values.text);
  if (!text.trim()) return { ...empty, errors: { text: 'Enter some text.' } };
  return { payload: text, errors: {}, isValid: true };
}

export function encodeEmail(values: FieldValues): EncodeResult {
  const to = str(values.to).trim();
  const subject = str(values.subject);
  const body = str(values.body);
  const errors: FieldErrors = {};
  if (!to) errors.to = 'Enter a recipient.';
  else if (!EMAIL_RE.test(to)) errors.to = 'Enter a valid email address.';
  if (Object.keys(errors).length) return { ...empty, errors };

  const params: string[] = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  const query = params.length ? `?${params.join('&')}` : '';
  return { payload: `mailto:${to}${query}`, errors: {}, isValid: true };
}

export function encodePhone(values: FieldValues): EncodeResult {
  const phone = str(values.phone).trim();
  if (!phone) return { ...empty, errors: { phone: 'Enter a phone number.' } };
  return { payload: `tel:${phone}`, errors: {}, isValid: true };
}

export function encodeSms(values: FieldValues): EncodeResult {
  const phone = str(values.phone).trim();
  const message = str(values.message);
  if (!phone) return { ...empty, errors: { phone: 'Enter a phone number.' } };
  const query = message ? `?body=${encodeURIComponent(message)}` : '';
  return { payload: `sms:${phone}${query}`, errors: {}, isValid: true };
}

export function encodeWifi(values: FieldValues): EncodeResult {
  const ssid = str(values.ssid).trim();
  const password = str(values.password);
  const encryption = str(values.encryption) || 'WPA';
  const hidden = bool(values.hidden);
  if (!ssid) return { ...empty, errors: { ssid: 'Enter a network name (SSID).' } };

  let payload = `WIFI:T:${encryption};S:${escapeWifi(ssid)};`;
  if (encryption !== 'nopass') {
    payload += `P:${escapeWifi(password)};`;
    payload += `H:${hidden ? 'true' : 'false'};`;
  }
  payload += ';';
  return { payload, errors: {}, isValid: true };
}

export function encodeVCard(values: FieldValues): EncodeResult {
  const name = str(values.name).trim();
  const phone = str(values.phone).trim();
  const email = str(values.email).trim();
  const org = str(values.org).trim();
  const url = str(values.url).trim();

  const errors: FieldErrors = {};
  if (!name) errors.name = 'Enter a name.';
  if (email && !EMAIL_RE.test(email)) errors.email = 'Enter a valid email address.';
  if (errors.name) return { ...empty, errors };

  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeVCard(name)}`];
  if (phone) lines.push(`TEL:${escapeVCard(phone)}`);
  if (email) lines.push(`EMAIL:${escapeVCard(email)}`);
  if (org) lines.push(`ORG:${escapeVCard(org)}`);
  if (url) lines.push(`URL:${escapeVCard(url)}`);
  lines.push('END:VCARD');

  return { payload: lines.join('\n'), errors, isValid: true };
}
