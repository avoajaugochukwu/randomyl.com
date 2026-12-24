'use client';

import { useState } from 'react';
import { Download, RefreshCw } from 'lucide-react';
import QRCode from 'qrcode';

import { useGenerator } from '@/app/hooks/useGenerator';
import { PROMPT_MAX } from '@/lib/aiLimits';
import { EMPTY_FIELDS, qrContent, type QrFields, type QrType } from '@/lib/qrContent';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

interface GeneratorResponse {
  content: string;
}

interface QROptions {
  size: number;
  errorCorrection: 'L' | 'M' | 'Q' | 'H';
  foregroundColor: string;
  backgroundColor: string;
}

interface QRImage {
  content: string;
  png: string;
  jpeg: string;
  svg: string;
}

const contentTypes: { value: QrType; label: string }[] = [
  { value: 'url', label: 'URL' },
  { value: 'text', label: 'Text' },
  { value: 'contact', label: 'Contact Info' },
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone Number' },
  { value: 'wifi', label: 'WiFi Credentials' },
  { value: 'calendar', label: 'Calendar Event' },
];

const sources = [
  { value: 'own', label: 'Use my details' },
  { value: 'ai', label: 'Make up sample content with AI' },
] as const;

async function drawQr(content: string, { size, errorCorrection, foregroundColor, backgroundColor }: QROptions): Promise<QRImage> {
  const settings = {
    width: Math.min(1000, Math.max(100, size || 300)),
    margin: 1,
    errorCorrectionLevel: errorCorrection,
    color: { dark: foregroundColor, light: backgroundColor },
  };
  const svg = await QRCode.toString(content, { ...settings, type: 'svg' });
  return {
    content,
    png: await QRCode.toDataURL(content, settings),
    jpeg: await QRCode.toDataURL(content, { ...settings, type: 'image/jpeg' }),
    svg: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`,
  };
}

const errorCorrectionLevels = [
  { value: 'L', label: 'Low (7%)' },
  { value: 'M', label: 'Medium (15%)' },
  { value: 'Q', label: 'Quartile (25%)' },
  { value: 'H', label: 'High (30%)' },
];

const wifiEncryptionTypes = [
  { value: 'WPA', label: 'WPA/WPA2' },
  { value: 'WEP', label: 'WEP' },
  { value: 'None', label: 'None' },
];

export default function QRGenerator() {
  const [source, setSource] = useState<'own' | 'ai'>('own');
  const [type, setType] = useState<QrType>('url');
  const [prompt, setPrompt] = useState('');
  const [contentValues, setContentValues] = useState<QrFields>(EMPTY_FIELDS);
  const [options, setOptions] = useState<QROptions>({
    size: 300,
    errorCorrection: 'M',
    foregroundColor: '#000000',
    backgroundColor: '#FFFFFF',
  });
  const [image, setImage] = useState<QRImage | null>(null);

  // Only the type and the prompt are sent. The form fields stay in the browser.
  const [{ loading, error }, askAi] = useGenerator<GeneratorResponse>(prompt, 'qr', { type });

  const handleOptionChange = (key: keyof QROptions, value: string | number) => {
    setOptions(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleContentChange = (key: keyof QrFields, value: string) => {
    setContentValues(prev => ({ ...prev, [key]: value }));
  };

  const handleDownload = (format: 'png' | 'svg' | 'jpeg') => {
    if (!image) return;

    const link = document.createElement('a');
    link.href = image[format];
    link.download = `qr-code.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const generate = async (e: React.FormEvent) => {
    e.preventDefault();
    setImage(null);

    let content: string;
    if (source === 'ai') {
      const reply = await askAi(e);
      if (!reply) return;
      content = reply.content;
    } else {
      const built = qrContent(type, contentValues);
      if ('error' in built) {
        toast.error(built.error);
        return;
      }
      content = built.content;
    }

    try {
      setImage(await drawQr(content, options));
    } catch {
      toast.error('That is too much for one QR code. Make it shorter.');
    }
  };

  // Render content-specific input fields based on selected type
  const renderContentFields = () => {
    switch (type) {
      case 'url':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                value={contentValues.url}
                onChange={(e) => handleContentChange('url', e.target.value)}
                placeholder="https://example.com"
              />
            </div>
          </div>
        );
        
      case 'text':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="text">Text</Label>
              <Textarea
                id="text"
                value={contentValues.text}
                onChange={(e) => handleContentChange('text', e.target.value)}
                placeholder="Enter your text here"
                rows={4}
              />
            </div>
          </div>
        );
        
      case 'contact':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="contactName">Name</Label>
              <Input
                id="contactName"
                value={contentValues.contactName}
                onChange={(e) => handleContentChange('contactName', e.target.value)}
                placeholder="John Doe"
              />
            </div>
            <div>
              <Label htmlFor="contactPhone">Phone</Label>
              <Input
                id="contactPhone"
                value={contentValues.contactPhone}
                onChange={(e) => handleContentChange('contactPhone', e.target.value)}
                placeholder="+1 (123) 456-7890"
              />
            </div>
            <div>
              <Label htmlFor="contactEmail">Email</Label>
              <Input
                id="contactEmail"
                value={contentValues.contactEmail}
                onChange={(e) => handleContentChange('contactEmail', e.target.value)}
                placeholder="email@example.com"
              />
            </div>
            <div>
              <Label htmlFor="contactAddress">Address</Label>
              <Textarea
                id="contactAddress"
                value={contentValues.contactAddress}
                onChange={(e) => handleContentChange('contactAddress', e.target.value)}
                placeholder="123 Main St, City, Country"
                rows={2}
              />
            </div>
          </div>
        );
        
      case 'email':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="emailAddress">Email Address</Label>
              <Input
                id="emailAddress"
                value={contentValues.emailAddress}
                onChange={(e) => handleContentChange('emailAddress', e.target.value)}
                placeholder="recipient@example.com"
              />
            </div>
            <div>
              <Label htmlFor="emailSubject">Subject (optional)</Label>
              <Input
                id="emailSubject"
                value={contentValues.emailSubject}
                onChange={(e) => handleContentChange('emailSubject', e.target.value)}
                placeholder="Meeting Request"
              />
            </div>
            <div>
              <Label htmlFor="emailBody">Body (optional)</Label>
              <Textarea
                id="emailBody"
                value={contentValues.emailBody}
                onChange={(e) => handleContentChange('emailBody', e.target.value)}
                placeholder="Hello, I'd like to schedule a meeting..."
                rows={3}
              />
            </div>
          </div>
        );
        
      case 'phone':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="phoneNumber">Phone Number</Label>
              <Input
                id="phoneNumber"
                value={contentValues.phoneNumber}
                onChange={(e) => handleContentChange('phoneNumber', e.target.value)}
                placeholder="+1 (123) 456-7890"
              />
            </div>
          </div>
        );
        
      case 'wifi':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="wifiSsid">Network Name (SSID)</Label>
              <Input
                id="wifiSsid"
                value={contentValues.wifiSsid}
                onChange={(e) => handleContentChange('wifiSsid', e.target.value)}
                placeholder="WiFi Network Name"
              />
            </div>
            <div>
              <Label htmlFor="wifiPassword">Password</Label>
              <Input
                id="wifiPassword"
                type="password"
                value={contentValues.wifiPassword}
                onChange={(e) => handleContentChange('wifiPassword', e.target.value)}
                placeholder="WiFi Password"
              />
            </div>
            <div>
              <Label htmlFor="wifiEncryption">Encryption Type</Label>
              <Select
                value={contentValues.wifiEncryption}
                onValueChange={(value) => handleContentChange('wifiEncryption', value)}
              >
                <SelectTrigger id="wifiEncryption" className="w-full">
                  <SelectValue placeholder="Select encryption type" />
                </SelectTrigger>
                <SelectContent>
                  {wifiEncryptionTypes.map(type => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        );
        
      case 'calendar':
        return (
          <div className="space-y-4">
            <div>
              <Label htmlFor="calendarTitle">Event Title</Label>
              <Input
                id="calendarTitle"
                value={contentValues.calendarTitle}
                onChange={(e) => handleContentChange('calendarTitle', e.target.value)}
                placeholder="Team Meeting"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="calendarStart">Start Date & Time</Label>
                <Input
                  id="calendarStart"
                  type="datetime-local"
                  value={contentValues.calendarStart}
                  onChange={(e) => handleContentChange('calendarStart', e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="calendarEnd">End Date & Time</Label>
                <Input
                  id="calendarEnd"
                  type="datetime-local"
                  value={contentValues.calendarEnd}
                  onChange={(e) => handleContentChange('calendarEnd', e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="calendarLocation">Location (optional)</Label>
              <Input
                id="calendarLocation"
                value={contentValues.calendarLocation}
                onChange={(e) => handleContentChange('calendarLocation', e.target.value)}
                placeholder="Conference Room A"
              />
            </div>
            <div>
              <Label htmlFor="calendarDescription">Description (optional)</Label>
              <Textarea
                id="calendarDescription"
                value={contentValues.calendarDescription}
                onChange={(e) => handleContentChange('calendarDescription', e.target.value)}
                placeholder="Monthly team sync to discuss project status"
                rows={2}
              />
            </div>
          </div>
        );
        
      default:
        return null;
    }
  };

  return (
    <div className="panel flex flex-col gap-4 max-w-2xl mx-auto w-full p-6 md:p-8">
      <form onSubmit={generate} className="space-y-4">
        <div className="flex flex-wrap gap-2">
          {sources.map(item => (
            <Button
              key={item.value}
              type="button"
              disabled={loading}
              variant={source === item.value ? 'default' : 'outline'}
              size="sm"
              aria-pressed={source === item.value}
              onClick={() => { setSource(item.value); setImage(null); }}
            >
              {item.label}
            </Button>
          ))}
        </div>

        <div>
          <p className="text-sm font-medium mb-1">Type of content</p>
          <Select
            disabled={loading}
            value={type}
            onValueChange={(value: string) => {
              setType((value || 'url') as QrType);
              setImage(null);
            }}
          >
            <SelectTrigger className="w-full" aria-label="Content type">
              <SelectValue placeholder="Select type of content" />
            </SelectTrigger>
            <SelectContent>
              {contentTypes.map(contentType => (
                <SelectItem key={contentType.value} value={contentType.value}>
                  {contentType.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {source === 'own' ? (
          renderContentFields()
        ) : (
          <div>
            <p className="text-sm font-medium mb-1">Content prompt (optional)</p>
            <Input
              value={prompt}
              maxLength={PROMPT_MAX}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPrompt(e.target.value)}
              placeholder="e.g., tech blog, restaurant menu, business card"
            />
            <p className="text-xs text-muted-foreground mt-1">
              The AI invents the content. Do not print it as your own link or details.
            </p>
          </div>
        )}

        <div className="border-t pt-4">
          <p className="text-sm font-medium mb-3">QR Code Options</p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="qrSize">QR Code size (px)</Label>
              <Input
                id="qrSize"
                type="number"
                value={options.size}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  handleOptionChange('size', Number(e.target.value))}
                min={100}
                max={1000}
                step={50}
              />
            </div>

            <div>
              <Label htmlFor="errorCorrection">Error correction</Label>
              <Select
                value={options.errorCorrection}
                onValueChange={(value: string) => handleOptionChange('errorCorrection', value || 'M')}
              >
                <SelectTrigger id="errorCorrection" className="w-full">
                  <SelectValue placeholder="Select error correction" />
                </SelectTrigger>
                <SelectContent>
                  {errorCorrectionLevels.map(level => (
                    <SelectItem key={level.value} value={level.value}>
                      {level.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="fgColor">Foreground color</Label>
              <Input
                id="fgColor"
                type="color"
                value={options.foregroundColor}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  handleOptionChange('foregroundColor', e.target.value)}
                className="h-10 cursor-pointer"
              />
            </div>

            <div>
              <Label htmlFor="bgColor">Background color</Label>
              <Input
                id="bgColor"
                type="color"
                value={options.backgroundColor}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => 
                  handleOptionChange('backgroundColor', e.target.value)}
                className="h-10 cursor-pointer"
              />
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <Button
            type="submit"
            disabled={loading}
            className="flex-1"
            size="lg"
          >
            {loading ? (
              'Generating...'
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" /> Generate QR Code
              </>
            )}
          </Button>
        </div>
      </form>

      {loading && (
        <div className="flex justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      )}

      {source === 'ai' && error && (
        <div className="text-red-500 text-center p-4">
          {error}
        </div>
      )}

      {image && (
        <div className="mt-4">
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">Generated QR Code:</p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload('png')}
              >
                <Download className="mr-2 h-4 w-4" /> PNG
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload('svg')}
              >
                <Download className="mr-2 h-4 w-4" /> SVG
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleDownload('jpeg')}
              >
                <Download className="mr-2 h-4 w-4" /> JPEG
              </Button>
            </div>
          </div>
          <div className="bg-muted/50 p-4 rounded-md flex justify-center">
            <img src={image.png} alt="Generated QR Code" />
          </div>
          <div className="mt-2">
            <p className="text-sm text-muted-foreground break-all whitespace-pre-wrap">Content: {image.content}</p>
          </div>
        </div>
      )}
    </div>
  );
} 