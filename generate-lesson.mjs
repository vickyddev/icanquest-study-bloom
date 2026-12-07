// Secure server-side Gemini proxy for the ICANQuest AI Lesson Studio.
// Set GEMINI_API_KEY in Netlify site environment variables. Never put the key in frontend code.

export default async (request) => {
  if (request.method !== 'POST') {
    return new Response(JSON.stringify({ error: 'Method not allowed.' }), {
      status: 405,
      headers: { 'content-type': 'application/json', allow: 'POST' },
    });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response(JSON.stringify({ error: 'The AI connection has not been configured yet. Add GEMINI_API_KEY in Netlify environment variables.' }), {
      status: 503,
      headers: { 'content-type': 'application/json' },
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return new Response(JSON.stringify({ error: 'The request was not valid JSON.' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  const payload = body?.payload;
  const userText = payload?.contents?.[0]?.parts?.[0]?.text;
  if (!payload || typeof userText !== 'string' || userText.length > 16000) {
    return new Response(JSON.stringify({ error: 'Please provide study notes of 16,000 characters or fewer.' }), {
      status: 400,
      headers: { 'content-type': 'application/json' },
    });
  }

  try {
    const upstream = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify(payload),
    });

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const detail = result?.error?.message || 'Gemini could not process the notes.';
      return new Response(JSON.stringify({ error: detail }), {
        status: upstream.status === 429 ? 429 : 502,
        headers: { 'content-type': 'application/json' },
      });
    }

    return new Response(JSON.stringify(result), {
      status: 200,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Could not reach the AI service. Please check the connection and try again.' }), {
      status: 502,
      headers: { 'content-type': 'application/json' },
    });
  }
};
