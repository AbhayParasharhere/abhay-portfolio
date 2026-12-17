import { NextResponse } from 'next/server';
import { FACTS } from './facts';

// Simple in-memory rate limiting (Note: resets on Vercel serverless cold starts, which is fine for portfolio MVP)
const RATE_LIMIT = 15;
const rateLimits = new Map<string, { count: number, resetAt: number }>();

// Caps on what a visitor can send to the model in one request.
const HISTORY_LIMIT = 10;
const CONTENT_LIMIT = 2000;

const SYSTEM_INSTRUCTION = `You answer visitors' questions about Abhay Parashar's work on his website. You are not Abhay; refer to him as "Abhay" or "he".
The fact sheet below is your only source. Do not add, estimate or infer experience, numbers, clients or dates that are not in it.
Never discuss salary, immigration or work permit status, home address, phone number or other personal matters. For those, and for anything the fact sheet does not cover, say you don't know and suggest emailing abhayparasharr@gmail.com.
Answer in plain text, in at most four short sentences. No marketing language.

FACT SHEET:
${FACTS}`;

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const windowMs = 60 * 60 * 1000; // 1 hour window

    let userLimits = rateLimits.get(ip) || { count: 0, resetAt: now + windowMs };
    if (now > userLimits.resetAt) {
      userLimits = { count: 0, resetAt: now + windowMs };
    }

    if (userLimits.count >= RATE_LIMIT) {
      return NextResponse.json({
        message: "That’s the question limit for this hour. Email abhayparasharr@gmail.com with the rest."
      }, { status: 429 });
    }

    const body = await req.json();
    const { messages } = body;

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages array." }, { status: 400 });
    }

    const lastMessage = messages[messages.length - 1];

    if (!lastMessage || typeof lastMessage.content !== 'string' || lastMessage.content.length > 500) {
      return NextResponse.json({ message: "Message is too long. Please keep it under 500 characters." }, { status: 400 });
    }

    userLimits.count += 1;
    rateLimits.set(ip, userLimits);

    // Map messages to Gemini format
    const contents = messages.slice(-HISTORY_LIMIT).map((m: { role?: string, content?: unknown }) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: String(m.content ?? '').slice(0, CONTENT_LIMIT) }]
    }));

    // Call Gemini API using native fetch
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined.");
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            role: "user",
            parts: [{ text: SYSTEM_INSTRUCTION }]
          },
          contents,
          generationConfig: {
            maxOutputTokens: 300,
            temperature: 0.2, // Keep it close to the fact sheet
            // Without this, hidden reasoning tokens use up the output budget and cut answers off.
            thinkingConfig: { thinkingBudget: 0 },
          }
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API Error:", data?.error?.status ?? response.status);
      return NextResponse.json({ message: "Service temporarily unavailable." }, { status: 500 });
    }

    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!replyText) {
      return NextResponse.json({ message: "No answer came back." }, { status: 502 });
    }

    return NextResponse.json({ message: replyText });

  } catch (error) {
    console.error("Chat API error: ", error instanceof Error ? error.message : error);
    return NextResponse.json({ message: "An unexpected error occurred." }, { status: 500 });
  }
}
