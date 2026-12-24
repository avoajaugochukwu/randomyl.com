import { getOpenAI, CHAT_MODEL } from '@/lib/openai';
import { admit, oneOf, promptText } from '@/lib/aiGuard';
import { NextResponse } from 'next/server';
import QRCode from 'qrcode';

const TYPES = ['url', 'text', 'contact', 'email', 'phone', 'wifi', 'calendar'] as const;
const LEVELS = ['L', 'M', 'Q', 'H'] as const;
const SIZE_MIN = 100;
const SIZE_MAX = 1000;

const color = (value: unknown): string | null =>
  typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : null;

function parseInput(body: Record<string, unknown>) {
  const type = oneOf(body.type, TYPES);
  const prompt = body.prompt === '' ? '' : promptText(body.prompt);
  const errorCorrection = oneOf(body.errorCorrection, LEVELS);
  const foregroundColor = color(body.foregroundColor);
  const backgroundColor = color(body.backgroundColor);
  const { size } = body;
  if (!type || prompt === null || !errorCorrection || !foregroundColor || !backgroundColor) return null;
  if (typeof size !== 'number') return null;
  return {
    type,
    prompt,
    errorCorrection,
    foregroundColor,
    backgroundColor,
    size: Math.min(SIZE_MAX, Math.max(SIZE_MIN, size)),
  };
}

export async function POST(req: Request) {
  try {
    const input = await admit(req, parseInput);
    if (input instanceof NextResponse) return input;
    const { type, prompt, size, errorCorrection, foregroundColor, backgroundColor } = input;

    // Generate content based on type and prompt
    let systemPrompt = `Generate a realistic ${type} content`;
    if (prompt) {
      systemPrompt += ` related to: ${prompt}`;
    }

    systemPrompt += `. For URLs, ensure they start with http:// or https://. For contact info, use vCard format. For WiFi, use WiFi URI scheme.`;

    const completion = await getOpenAI().chat.completions.create({
      model: CHAT_MODEL,
      messages: [
        {
          role: "system",
          content: systemPrompt
        }
      ],
      temperature: 0.7,
      max_tokens: 150,
    });

    const content = completion.choices[0].message.content || '';

    // Generate QR code
    const qrCode = await QRCode.toDataURL(content, {
      width: size,
      margin: 1,
      errorCorrectionLevel: errorCorrection,
      color: {
        dark: foregroundColor,
        light: backgroundColor,
      },
    });

    return NextResponse.json({
      qrCode,
      content,
    });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate QR code' },
      { status: 500 }
    );
  }
} 