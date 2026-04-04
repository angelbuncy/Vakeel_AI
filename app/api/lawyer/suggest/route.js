import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { content } = await request.json();
    
    if (!content || content.length < 20) {
      return NextResponse.json({ suggestion: "Please draft more content before requesting an analysis." });
    }

    const sysPrompt = `You are a Senior Legal Partner at an elite firm reviewing a junior advocate's petition draft.
The user will provide a snippet of their draft. They need a highly intelligent, sharp, and concise 1-2 sentence suggestion on how to improve it.
Provide specific Indian Penal Code (IPC/BNS/CrPC) or Constitutional sections they should consider citing to strengthen the argument.
Return ONLY the raw suggestion text without any conversational filler, markdown formatting, or bullet points. Avoid preamble like "Here is a suggestion".`;

    const res = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: `Draft Snippet:\n\n${content}` }
        ],
        model: "llama3:8b",
        stream: false
      }),
    });

    const data = await res.json();
    const suggestion = data?.message?.content || "Consider revising this section for stronger procedural clarity.";
    
    return NextResponse.json({ suggestion: suggestion.trim() });
  } catch (error) {
    console.error("Legal Suggestion Gen Error:", error);
    return NextResponse.json({ suggestion: "Error connecting to Vakeel.AI engine. Please ensure Ollama is running." }, { status: 500 });
  }
}
