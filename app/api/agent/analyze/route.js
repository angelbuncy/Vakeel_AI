import { NextResponse } from 'next/server';

export async function POST(request) {
  const body = await request.json();
  const text = `${body.situation || ''} ${body.parties || ''} ${body.timeline || ''}`.trim();
  
  const prompt = `Analyze the following legal situation and provide a JSON response summarizing the analysis.
Situation details: ${text || 'Rent dispute'}

Return STRICTLY a valid JSON object with the following keys and NO other text or markdown:
"urgency" (Low, Medium, or High),
"clientTone" (describe in 3-5 words),
"opposition" (describe in 3-5 words),
"recommendedTone" (describe in 3-5 words),
"noticeType" (e.g. Standard Legal Notice, Urgent Legal Notice).`;

  try {
    const res = await fetch("http://localhost:11434/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [
          { role: "system", content: "You are a professional legal analyst." },
          { role: "user", content: prompt }
        ],
        model: "llama3:8b",
        format: "json",
        stream: false
      }),
    });

    const data = await res.json();
    let content = data?.message?.content || "";
    // Clean up if the model includes markdown formatting for JSON
    content = content.replace(/^```json/gm, '').replace(/```$/gm, '').trim();
    
    let parsedData;
    try {
      const jsonStart = content.indexOf('{');
      const jsonEnd = content.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        parsedData = JSON.parse(content.substring(jsonStart, jsonEnd + 1));
      } else {
        throw new Error("No JSON object found");
      }
    } catch (e) {
      console.warn("Could not parse response as JSON, using fallback data. Response was:", content);
      parsedData = {
        urgency: text.toLowerCase().includes('urgent') ? 'High' : 'Medium',
        clientTone: "Distressed",
        opposition: "Unresponsive",
        recommendedTone: "Firm",
        noticeType: "Standard Legal Notice"
      };
    }

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error("Local Ollama Inference error: ", error);
    return NextResponse.json({
      urgency: 'Medium',
      clientTone: 'Calm, formal grievance',
      opposition: 'Unresponsive, standard',
      recommendedTone: 'Firm, legally objective',
      noticeType: 'Standard Legal Notice'
    });
  }
}
