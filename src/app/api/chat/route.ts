export async function POST(req: Request) {
  const {messages} = await req.json();
  const lastMessage = messages[messages.length - 1].content;

  // Simulate a streaming response
  const responseText = `This is an AI simulation responding to: "${lastMessage}". In a production environment, this would connect to an LLM via Vercel AI SDK to answer questions about my engineering and data analysis background, utilizing a RAG architecture over my CV and project specs.`;
  
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const words = responseText.split(' ');
      for (const word of words) {
        // Vercel AI SDK expects standard text when format is not specified
        controller.enqueue(encoder.encode(word + ' '));
        await new Promise(r => setTimeout(r, 50));
      }
      controller.close();
    }
  });

  return new Response(stream, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
