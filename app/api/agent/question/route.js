import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const { stage, context } = body;
  
  let sysPrompt = "You are a professional Indian lawyer named Vakeel.AI conducting a client intake interview. Ask exactly ONE short, empathetic question. Output ONLY the question text.";
  let userPrompt = "";

  if (stage === 'SITUATION') {
    userPrompt = `The client has a '${context.caseType}'. Ask them to briefly describe their situation and what outcome they are seeking.`;
  } else if (stage === 'PARTIES') {
    userPrompt = `The situation is: '${context.situation}'. Ask them who the other parties involved are and what their relationship is.`;
  } else if (stage === 'TIMELINE') {
    userPrompt = `The other parties are: '${context.parties}'. Ask them when this issue started and for a brief timeline.`;
  } else {
    // Fallback
    return NextResponse.json({ question: "Could you provide more details?" });
  }

  try {
    const res = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: sysPrompt },
          { role: "user", content: userPrompt }
        ],
        model: "llama3:8b",
        stream: false
      }),
    });

    const data = await res.json();
    let content = data?.message?.content || "";
    content = content.replace(/^"|"$/g, '').trim();

    return NextResponse.json({ question: content });
  } catch (error) {
    console.error("Question Generation Error: ", error);
    // Generic fallbacks if local LLM fails
    const fallbacks = {
      SITUATION: `I understand this is a ${context.caseType}. Could you briefly describe the situation in your own words?`,
      PARTIES: `Thank you. Could you tell me about the other party involved and your relationship with them?`,
      TIMELINE: `When did this issue first begin, and has it been ongoing?`
    };
    return NextResponse.json({ question: fallbacks[stage] || "Please provide more details." });
  }
}
