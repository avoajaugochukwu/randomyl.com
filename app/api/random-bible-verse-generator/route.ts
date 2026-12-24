import { NextResponse } from 'next/server';
import { getOpenAI, CHAT_MODEL } from '@/lib/openai';
import { admit, oneOf, promptText } from '@/lib/aiGuard';

const TRANSLATIONS = ['KJV', 'NIV', 'ESV', 'NLT'] as const;

export async function POST(req: Request) {
  try {
    const input = await admit(req, (body) => {
      const prompt = promptText(body.prompt);
      const translation = oneOf(body.translation, TRANSLATIONS);
      return prompt && translation ? { prompt, translation } : null;
    });
    if (input instanceof NextResponse) return input;
    const { prompt, translation } = input;

    const completion = await getOpenAI().chat.completions.create({
      messages: [
        {
          role: "system",
          content: `You are a Bible verse generator. Generate verses based on the user's request. 
          Return a JSON array of verse objects with properties: verse (the text), reference (book chapter:verse), 
          translation (${translation}), context (optional brief explanation of the verse's context), 
          and theme (optional category or theme of the verse).
          
          Format should match: {
            "verses": [
              {
                "verse": "For God so loved the world...",
                "reference": "John 3:16",
                "translation": "${translation}",
                "context": "Jesus explaining salvation to Nicodemus",
                "theme": "God's Love"
              }
            ]
          }
          
          Guidelines:
          - Ensure verses are accurate and properly referenced
          - Include context when relevant
          - Categorize verses by theme when possible
          - Use specified translation (${translation})
          - Limit to max 5 verses per request
          - Only use verified Bible translations
          `
        },
        {
          role: "user",
          content: prompt
        }
      ],
      model: CHAT_MODEL,
      response_format: { type: "json_object" },
      temperature: 0.7,
      max_tokens: 1200,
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
      { error: 'Failed to generate Bible verses' },
      { status: 500 }
    );
  }
} 