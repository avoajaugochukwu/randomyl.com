import { sample } from './sample';
import { EMPTY_FIELDS, type QrFields, type QrType } from './qrContent';

// Example data only: example.com, .org and .net are reserved names, and 555-0100 to 555-0199 are reserved phone numbers.
const SAMPLES: Record<QrType, Partial<QrFields>[]> = {
  url: [{ url: 'https://example.com' }, { url: 'https://example.org/menu' }, { url: 'https://example.net/tickets/1234' }],
  text: [
    { text: 'Hello! Your scanner works.' },
    { text: 'Table 12. Scan again to see the menu.' },
    { text: 'Sample coupon: SAVE10. For testing only.' },
  ],
  contact: [
    { contactName: 'Sam Example', contactPhone: '+1 212 555 0147', contactEmail: 'sam@example.com', contactAddress: '100 Example Street' },
    { contactName: 'Alex Sample', contactPhone: '+1 416 555 0123', contactEmail: 'alex@example.org', contactAddress: '25 Sample Avenue' },
  ],
  email: [
    { emailAddress: 'hello@example.com', emailSubject: 'Hello', emailBody: 'This is a test message.' },
    { emailAddress: 'bookings@example.org', emailSubject: 'Booking request', emailBody: 'A table for four on Friday, please.' },
  ],
  phone: [{ phoneNumber: '+1 212 555 0147' }, { phoneNumber: '+1 416 555 0123' }, { phoneNumber: '+1 303 555 0168' }],
  wifi: [
    { wifiSsid: 'Example Guest WiFi', wifiPassword: 'sample-password', wifiEncryption: 'WPA' },
    { wifiSsid: 'Example Open WiFi', wifiEncryption: 'None' },
  ],
  calendar: [
    { calendarTitle: 'Sample Team Meeting', calendarStart: '2030-06-14T10:00', calendarEnd: '2030-06-14T11:00', calendarLocation: 'Room A' },
    { calendarTitle: 'Sample Birthday Party', calendarStart: '2030-08-03T15:00', calendarEnd: '2030-08-03T18:00', calendarLocation: '100 Example Street' },
  ],
};

export const sampleFields = (type: QrType): QrFields => ({ ...EMPTY_FIELDS, ...sample(SAMPLES[type], 1)[0] });
