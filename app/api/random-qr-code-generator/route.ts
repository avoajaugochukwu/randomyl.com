import { getOpenAI, CHAT_MODEL } from '@/lib/openai';
import { admit, oneOf, promptText } from '@/lib/aiGuard';
import { NextResponse } from 'next/server';
import { QR_TYPES } from '@/lib/qrContent';

function parseInput(body: Record<string, unknown>) {
  const type = oneOf(body.type, QR_TYPES);
  const prompt = body.prompt === '' ? '' : promptText(body.prompt);
  return type && prompt !== null ? { type, prompt } : null;
}

export async function POST(req: Request) {
  try {
    const input = await admit(req, parseInput);
    if (input instanceof NextResponse) return input;
    const { type, prompt } = input;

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

    const content = completion.choices[0].message.content;
    if (!content) throw new Error('No response from OpenAI');

    return NextResponse.json({ content });
  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to make up QR content' },
      { status: 500 }
    );
  }
} 