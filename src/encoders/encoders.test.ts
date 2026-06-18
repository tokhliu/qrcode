import { describe, expect, it } from 'vitest';
import {
  encodeEmail,
  encodePhone,
  encodeSms,
  encodeText,
  encodeUrl,
  encodeVCard,
  encodeWifi,
} from './encoders';
import { defaultValuesFor, encode } from './registry';

describe('URL encoder', () => {
  it('prepends https:// when scheme omitted', () => {
    expect(encodeUrl({ url: 'example.com' }).payload).toBe('https://example.com');
  });

  it('keeps an explicit scheme unchanged', () => {
    expect(encodeUrl({ url: 'http://example.com/path' }).payload).toBe('http://example.com/path');
  });

  it('is invalid when empty', () => {
    const r = encodeUrl({ url: '' });
    expect(r.isValid).toBe(false);
    expect(r.errors.url).toBeTruthy();
  });
});

describe('Text encoder', () => {
  it('passes text through unchanged', () => {
    expect(encodeText({ text: 'Hello World' }).payload).toBe('Hello World');
  });

  it('is invalid when blank', () => {
    expect(encodeText({ text: '   ' }).isValid).toBe(false);
  });
});

describe('Email encoder', () => {
  it('encodes subject and body', () => {
    const r = encodeEmail({ to: 'a@b.com', subject: 'Hi', body: 'Test' });
    expect(r.payload).toBe('mailto:a@b.com?subject=Hi&body=Test');
  });

  it('omits the query when no subject/body', () => {
    expect(encodeEmail({ to: 'a@b.com' }).payload).toBe('mailto:a@b.com');
  });

  it('flags a malformed email missing @', () => {
    const r = encodeEmail({ to: 'invalid.com' });
    expect(r.isValid).toBe(false);
    expect(r.errors.to).toBeTruthy();
  });

  it('url-encodes special characters in subject/body', () => {
    const r = encodeEmail({ to: 'a@b.com', subject: 'Hi there', body: 'a&b=c' });
    expect(r.payload).toBe('mailto:a@b.com?subject=Hi%20there&body=a%26b%3Dc');
  });
});

describe('Phone & SMS encoders', () => {
  it('encodes a phone number as tel:', () => {
    expect(encodePhone({ phone: '+886912345678' }).payload).toBe('tel:+886912345678');
  });

  it('encodes an SMS with a message body', () => {
    expect(encodeSms({ phone: '+886912345678', message: 'Hello' }).payload).toBe(
      'sms:+886912345678?body=Hello',
    );
  });

  it('encodes an SMS without a message', () => {
    expect(encodeSms({ phone: '+886912345678' }).payload).toBe('sms:+886912345678');
  });
});

describe('WiFi encoder', () => {
  it('encodes a WPA network', () => {
    const r = encodeWifi({ ssid: 'MyNet', password: 'secret', encryption: 'WPA', hidden: false });
    expect(r.payload).toBe('WIFI:T:WPA;S:MyNet;P:secret;H:false;;');
  });

  it('encodes an open network without password', () => {
    const r = encodeWifi({ ssid: 'Guest', encryption: 'nopass' });
    expect(r.payload).toBe('WIFI:T:nopass;S:Guest;;');
  });

  it('escapes special characters in SSID and password', () => {
    const r = encodeWifi({ ssid: 'My;Net', password: 'a:b', encryption: 'WPA' });
    expect(r.payload).toBe('WIFI:T:WPA;S:My\\;Net;P:a\\:b;H:false;;');
  });

  it('is invalid without an SSID', () => {
    expect(encodeWifi({ ssid: '' }).isValid).toBe(false);
  });
});

describe('vCard encoder', () => {
  it('produces a valid vCard containing key fields', () => {
    const r = encodeVCard({ name: 'Jane Doe', phone: '+1234', email: 'jane@x.com' });
    expect(r.isValid).toBe(true);
    expect(r.payload).toContain('FN:Jane Doe');
    expect(r.payload).toContain('TEL:+1234');
    expect(r.payload).toContain('EMAIL:jane@x.com');
    expect(r.payload.startsWith('BEGIN:VCARD')).toBe(true);
    expect(r.payload.trimEnd().endsWith('END:VCARD')).toBe(true);
  });

  it('requires a name', () => {
    expect(encodeVCard({ name: '' }).isValid).toBe(false);
  });
});

describe('registry', () => {
  it('routes through encode() by content type', () => {
    expect(encode('url', { url: 'example.com' }).payload).toBe('https://example.com');
  });

  it('builds default values per type', () => {
    expect(defaultValuesFor('wifi')).toMatchObject({ encryption: 'WPA', hidden: false });
    expect(defaultValuesFor('url')).toMatchObject({ url: '' });
  });
});
