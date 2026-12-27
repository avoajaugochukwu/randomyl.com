'use client';

import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

const SAMPLES = [
  { label: 'Link', value: 'https://randomyl.com' },
  { label: 'Plain text', value: 'Hello from Randomyl. Your scanner works.' },
  { label: 'Phone', value: 'tel:+12125550147' },
  { label: 'Email', value: 'mailto:test@example.com' },
];

export default function SampleQrCodes() {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    Promise.all(SAMPLES.map((s) => QRCode.toDataURL(s.value, { width: 200, margin: 2 }))).then(setImages);
  }, []);

  return (
    <section className="wrap" id="scan-sample">
      <h2 className="h2">Scan a sample QR code</h2>
      <p className="prose-intro">
        Need a code to test a scanner or a camera app? Point your phone at any of these. They are
        harmless: a link, some text, a phone number and an email address.
      </p>
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {SAMPLES.map((s, i) => (
          <figure key={s.label} className="text-center">
            {images[i] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={images[i]} alt={`Sample QR code: ${s.label.toLowerCase()}`} width={200} height={200} className="mx-auto" />
            ) : (
              <div className="mx-auto aspect-square w-full max-w-[200px]" />
            )}
            <figcaption className="mt-2 text-sm text-muted-foreground">{s.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
