import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { query } = body;
  
  if (!query) {
    return NextResponse.json({ error: "Missing query parameter." }, { status: 400 });
  }

  const sysPrompt = `You are an elite Indian legal research tool designed for advocates.
The user will provide a scenario, crime, or abstract situation (e.g. "cheque bounce", "murder", or "cyber bullying").
You MUST respond ONLY with a raw, valid JSON array containing exactly 2 or 3 of the most relevant Indian Penal Code (IPC) or Bharatiya Nyaya Sanhita (BNS) or other specific Indian Law Sections that apply.
Do NOT include markdown formatting or backticks (\`\`\`).
The JSON array must have exactly this schema for each object:
{
  "id": "a unique string like section-138",
  "title": "The exact name of the crime/offense",
  "basis": "The exact Act or Section (e.g. Section 138 — Negotiable Instruments Act)",
  "explanation": "A highly technical, lawyer-facing statutory explanation of the ingredients of the offense.",
  "action": "Procedural next steps, indicating whether it is bailable/non-bailable, cognizable, or compoundable.",
  "meta_tags": ["array", "of", "4", "relevant", "legal", "keywords"]
}`;

  try {
    const res = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: `The legal situation is: "${query}". Return the raw JSON array containing the IPC/BNS sections.` }
        ],
        model: "llama3:8b",
        stream: false
      }),
    });

    const data = await res.json();
    let content = data?.message?.content || "[]";
    
    // Validate formatting if LLM hallucinated
    content = content.replace(/```json/g, "").replace(/```/g, "").trim();

    const parsedJson = JSON.parse(content);
    
    return NextResponse.json({ rights: parsedJson });
  } catch (error) {
    console.error("Legal Sections Generation Error: ", error);
    return NextResponse.json({ 
      error: "LLM Backend Failed",
      rights: [
        {
          id: "system-error",
          title: "Temporary System Error",
          basis: "Vakeel.AI System",
          explanation: "The LLM was unable to generate a sequence at this time.",
          action: "Check Ollama endpoint health.",
          meta_tags: ["error", "system", "retry"]
        }
      ]
    });
  }
}
