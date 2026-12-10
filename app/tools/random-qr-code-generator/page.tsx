import { pageMetadata } from '@/lib/seo';
import { Metadata } from 'next';
import Hero from '@/components/common/Hero';
import { FAQList } from '@/components/common/faq/FAQList';
import QRGenerator from './QRGenerator';
import SampleQrCodes from './SampleQrCodes';
import ToolDescription from '../components/descriptions/Description';
import OtherTools from '@/components/tools/OtherTools';

export const metadata: Metadata = pageMetadata({
  title: 'Random QR Code Generator: Free, No Sign-Up',
  description: 'Make a random QR code in seconds, or describe what it should hold and let AI fill it in: a link, text or contact card. Free QR codes to download and print.',
  path: '/tools/random-qr-code-generator',
});

export default function QRGeneratorPage() {
  return (
    <>
      <Hero
        title="Random QR Code Generator"
        description="This random QR code generator makes scannable codes for links, text or contact cards, with custom colors. Download as PNG or SVG."
        tag="Generator · Marketing & Web"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Tools', href: '/tools' }, { label: 'QR Code Generator' }]}
      />
      <section className="wrap" id="app">
        <QRGenerator />
      </section>
      <SampleQrCodes />
      <ToolDescription toolKey="qr" />
      <FAQList type="qr" />
      <OtherTools current="qr" />
    </>
  );
} 