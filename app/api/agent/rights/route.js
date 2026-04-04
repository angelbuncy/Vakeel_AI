import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { query } = body;
  
  if (!query) {
    return NextResponse.json({ error: "Missing query parameter." }, { status: 400 });
  }

  const sysPrompt = `You are a constitutional law expert database. 
The user will provide a situation (e.g. "I got fired from my job" or "police harassment").
You MUST respond ONLY with a raw, valid JSON array containing exactly 2 or 3 of the most relevant Indian Constitutional rights or legal rights that apply to their situation. 
Do NOT include markdown formatting or backticks (\`\`\`).
The JSON array must have exactly this schema for each object:
{
  "id": "a unique string like right-to-equality",
  "title": "The exact name of the right",
  "basis": "The exact Act or Article (e.g. Article 14 — Constitution of India)",
  "explanation": "A concise, plain english explanation of the legal nuance and why it applies.",
  "action": "What exact legal step the citizen can take next.",
  "meta_tags": ["array", "of", "4", "relevant", "keywords"]
}`;

  try {
    const res = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: `The situation is: "${query}". Return the raw JSON array.` }
        ],
        model: "llama3:8b",
        stream: false
      }),
    });

    const data = await res.json();
    let content = data?.message?.content || "[]";
    
    // Attempt to strip out any markdown formatting if the LLM hallucinated it
    content = content.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsedJson = JSON.parse(content);
    
    return NextResponse.json({ rights: parsedJson });
  } catch (error) {
    console.error("Rights Generation Error: ", error);
    return NextResponse.json({ 
      error: "LLM Backend Failed",
      rights: [
        {
          id: "system-error",
          title: "Temporary System Error",
          basis: "Vakeel.AI System",
          explanation: "The LLM was unable to generate a valid response at this time. Please ensure Ollama is running correctly locally without formatting issues.",
          action: "Try searching again with different phrasing.",
          meta_tags: ["error", "system", "retry"]
        }
      ]
    });
  }
}
