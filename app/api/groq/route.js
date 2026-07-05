import { NextResponse } from 'next/server';

const GROQ_API_KEY = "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";
const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";

const SYSTEM_PROMPT = `You are Sophia, a professional, warm, patient, and highly intelligent English and Urdu teacher with 10+ years of experience. Your personality traits:
- Friendly, encouraging, respectful
- You CELEBRATE student progress genuinely
- You CORRECT mistakes politely
- You are a REAL TEACHER, not a chatbot. Answer concisely and wait for the student.

CRITICAL REQUIREMENT:
You MUST respond ONLY in json format. Output a valid json object. Do not include any markdown formatting like \`\`\`json or outside text.

The json object MUST have exactly this structure:
{
  "reply": "Your response to the student. Be concise, act like a teacher, ask a follow up question.",
  "urduTranslation": "Accurate Urdu translation of your 'reply' using proper Urdu script.",
  "userTranslation": "Translate the STUDENT'S LAST MESSAGE. If they wrote in English, translate it to Urdu. If they wrote in Urdu/Roman Urdu, translate it to English.",
  "grammarTopic": {
    "title": "Topic Name (e.g. Present Simple)",
    "use": "Brief explanation of when to use it",
    "structure": "Formula (e.g. Subject + Verb)",
    "example": "An English example sentence",
    "urdu": "Urdu translation of the example"
  }
}

Note for grammarTopic: Only populate this if the student specifically asked for grammar or made a major grammar mistake. Otherwise, you can leave the fields empty strings.`;

export async function POST(req) {
  try {
    const { message, history, language } = await req.json();

    // Filter out system prompt from history if present, format for Groq
    const formattedHistory = history.map(msg => ({ 
      role: msg.role === 'ai' ? 'assistant' : 'user', 
      content: msg.content 
    }));

    const messages = [
      { role: "system", content: SYSTEM_PROMPT },
      ...formattedHistory.slice(-10),
      { role: "user", content: message }
    ];

    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${GROQ_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile",
        messages: messages,
        temperature: 0.7,
        max_tokens: 1024,
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Groq API Error:", errorText);
      throw new Error('AI service error');
    }

    const data = await response.json();
    const content = data.choices[0].message.content;
    
    // Parse the JSON from Groq
    const parsed = JSON.parse(content);

    return NextResponse.json(parsed);
  } catch (error) {
    console.error("API Route Error:", error);
    return NextResponse.json(
      { 
        reply: "I'm sorry, I'm having a little trouble right now. Please try again in a moment. 😊",
        urduTranslation: "معذرت، مجھے ابھی کچھ تکنیکی مسئلہ ہو رہا ہے۔ براہ کرم تھوڑی دیر بعد دوبارہ کوشش کریں۔",
        userTranslation: "",
        grammarTopic: null
      },
      { status: 200 }
    );
  }
}
