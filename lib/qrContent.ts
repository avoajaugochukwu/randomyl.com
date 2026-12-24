// What goes inside a QR code made from the visitor's own details. Runs in the browser only.
export const QR_TYPES = ['url', 'text', 'contact', 'email', 'phone', 'wifi', 'calendar'] as const;

export type QrType = (typeof QR_TYPES)[number];

export const EMPTY_FIELDS = {
  url: 'https://',
  text: '',
  contactName: '',
  contactPhone: '',
  contactEmail: '',
  contactAddress: '',
  emailAddress: '',
  emailSubject: '',
  emailBody: '',
  phoneNumber: '',
  wifiSsid: '',
  wifiPassword: '',
  wifiEncryption: 'WPA',
  calendarTitle: '',
  calendarStart: '',
  calendarEnd: '',
  calendarLocation: '',
  calendarDescription: '',
};

export type QrFields = typeof EMPTY_FIELDS;

const vText = (value: string) => value.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');
const wifiText = (value: string) => value.replace(/[\\;,:"]/g, '\\$&');
// "2026-03-04T15:30" from a datetime-local box -> "20260304T153000"
const icsTime = (value: string) => `${value.replace(/[-:]/g, '')}00`;
const number = (value: string) => value.replace(/\s+/g, '');

const lines = (rows: (string | false)[]) => rows.filter(Boolean).join('\r\n');

export function qrContent(type: QrType, f: QrFields): { content: string } | { error: string } {
  switch (type) {
    case 'url':
      return f.url && f.url !== 'https://' ? { content: f.url } : { error: 'URL is required' };
    case 'text':
      return f.text ? { content: f.text } : { error: 'Text is required' };
    case 'contact':
      if (!f.contactName) return { error: 'Contact name is required' };
      return {
        content: lines([
          'BEGIN:VCARD',
          'VERSION:3.0',
          `N:${vText(f.contactName)}`,
          `FN:${vText(f.contactName)}`,
          !!f.contactPhone && `TEL:${vText(f.contactPhone)}`,
          !!f.contactEmail && `EMAIL:${vText(f.contactEmail)}`,
          !!f.contactAddress && `ADR:;;${vText(f.contactAddress)};;;;`,
          'END:VCARD',
        ]),
      };
    case 'email': {
      if (!f.emailAddress) return { error: 'Email address is required' };
      const query = [
        f.emailSubject && `subject=${encodeURIComponent(f.emailSubject)}`,
        f.emailBody && `body=${encodeURIComponent(f.emailBody)}`,
      ]
        .filter(Boolean)
        .join('&');
      const address = encodeURIComponent(f.emailAddress.trim()).replace(/%40/g, '@').replace(/%2B/g, '+');
      return { content: `mailto:${address}${query ? `?${query}` : ''}` };
    }
    case 'phone':
      return f.phoneNumber ? { content: `tel:${number(f.phoneNumber)}` } : { error: 'Phone number is required' };
    case 'wifi': {
      if (!f.wifiSsid) return { error: 'Network name (SSID) is required' };
      const open = f.wifiEncryption === 'None';
      const password = open ? '' : `P:${wifiText(f.wifiPassword)};`;
      return { content: `WIFI:T:${open ? 'nopass' : f.wifiEncryption};S:${wifiText(f.wifiSsid)};${password};` };
    }
    case 'calendar':
      if (!f.calendarTitle || !f.calendarStart) return { error: 'Event title and start date are required' };
      return {
        content: lines([
          'BEGIN:VCALENDAR',
          'VERSION:2.0',
          'BEGIN:VEVENT',
          `SUMMARY:${vText(f.calendarTitle)}`,
          `DTSTART:${icsTime(f.calendarStart)}`,
          !!f.calendarEnd && `DTEND:${icsTime(f.calendarEnd)}`,
          !!f.calendarLocation && `LOCATION:${vText(f.calendarLocation)}`,
          !!f.calendarDescription && `DESCRIPTION:${vText(f.calendarDescription)}`,
          'END:VEVENT',
          'END:VCALENDAR',
        ]),
      };
  }
}
