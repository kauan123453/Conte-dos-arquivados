export interface SseStreamOptions {
  url: string;
  body: Record<string, unknown>;
  signal: AbortSignal;
  onDelta: (chunk: string) => void;
}

export async function consumeSseStream({
  url,
  body,
  signal,
  onDelta,
}: SseStreamOptions): Promise<void> {
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    let message = 'Não foi possível obter resposta da IA.';
    try {
      const data = await response.json();
      if (data?.error) message = String(data.error);
    } catch {
      // ignora erro de parse
    }
    throw new Error(message);
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('text/event-stream') || !response.body) {
    const data = await response.json();
    if (data?.error) throw new Error(String(data.error));
    if (data?.answer) onDelta(String(data.answer));
    return;
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    const events = buffer.split('\n\n');
    buffer = events.pop() || '';

    for (const rawEvent of events) {
      const line = rawEvent
        .split('\n')
        .find((l) => l.startsWith('data:'));
      if (!line) continue;
      const jsonStr = line.slice(5).trim();
      if (!jsonStr) continue;
      try {
        const parsed = JSON.parse(jsonStr) as {
          delta?: string;
          error?: string;
          done?: boolean;
        };
        if (parsed.error) {
          throw new Error(parsed.error);
        }
        if (parsed.delta) {
          onDelta(parsed.delta);
        }
        if (parsed.done) {
          return;
        }
      } catch (err) {
        if (err instanceof Error && err.message && !err.message.includes('JSON')) {
          throw err;
        }
      }
    }
  }
}
