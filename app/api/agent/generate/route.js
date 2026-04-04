export async function POST(request) {
  const body = await request.json();
  
  const prompt = `You are a professional legal assistant. Generate a formal Legal Notice based on the following details:
Case Type: ${body.caseType || 'Dispute'}
Situation: ${body.situation || 'Not provided'}
Parties Involved: ${body.parties || 'Not provided'}
Timeline: ${body.timeline || 'Not provided'}

Please write the complete draft in a formal and respectful tone. Do NOT include any meta-commentary, just the notice itself starting with 'DRAFT LEGAL NOTICE'. Ensure it looks like standard legal boilerplate.`;

  const stream = new ReadableStream({
    async start(controller) {
      const encoder = new TextEncoder();
      try {
        const res = await fetch("http://localhost:11434/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            messages: [
              { role: "system", content: "You are a professional Indian lawyer drafting a legal notice." },
              { role: "user", content: prompt }
            ],
            model: "llama3:8b",
            stream: true
          }),
        });

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          
          const chunkStr = decoder.decode(value, { stream: true });
          const lines = chunkStr.split('\n');
          
          for (let line of lines) {
            if (line.trim()) {
              try {
                const parsed = JSON.parse(line);
                if (parsed.message?.content) {
                  const sseChunk = `data: ${JSON.stringify(parsed.message.content)}\n\n`;
                  controller.enqueue(encoder.encode(sseChunk));
                }
              } catch (e) {}
            }
          }
        }
      } catch (error) {
        console.error("Local Ollama Inference error: ", error);
        const errMsg = `data: ${JSON.stringify("\n\n[Error generating content from local Ollama model]")}\n\n`;
        controller.enqueue(encoder.encode(errMsg));
      } finally {
        controller.close();
      }
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive'
    }
  });
}
