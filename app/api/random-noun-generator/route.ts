import { NextResponse } from 'next/server';
import { getOpenAI, CHAT_MODEL } from '@/lib/openai';
import { admit, promptText } from '@/lib/aiGuard';

export async function POST(req: Request) {
  try {
    const input = await admit(req, (body) => {
      const prompt = promptText(body.prompt);
      return prompt ? { prompt } : null;
    });
    if (input instanceof NextResponse) return input;

    const completion = await getOpenAI().chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a noun generator. Generate nouns based on the user's request. 
          Return a JSON array of noun objects with properties: word, type (e.g., concrete, abstract, proper, collective), 
          and optionally a brief definition. Format should match: {"nouns": [{"word": "example", "type": "concrete", "definition": "optional explanation"}]}`
        },
        {
          role: "user",
          content: input.prompt
        }
      ],
      model: CHAT_MODEL,
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 2000,
    });

    const data = completion.choices[0].message.content;
    if (!data) {
      return NextResponse.json(
        { error: 'No response from OpenAI' },
        { status: 500 }
      );
    }
    return NextResponse.json(JSON.parse(data));

  } catch (error) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: 'Failed to generate nouns' },
      { status: 500 }
    );
  }
} 