// Netlify serverless function: keeps the Gemini API key on the server.
// This commit also triggers a fresh production deploy after environment changes.
export default async (request) => {
  if (request.method !== "POST") {
    return new Response(JSON.stringify({ error: "Method not allowed." }), {
      status: 405,
      headers: { "Content-Type": "application/json", "Allow": "POST" },
    });
  }

  const apiKey = Netlify.env.get("GEMINI_API_KEY");
  if (!apiKey) {
    return new Response(JSON.stringify({
      error: "Gemini is not connected yet. Add GEMINI_API_KEY in your Netlify environment variables, then redeploy.",
    }), {
      status: 503,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const body = await request.json();
    if (!body || typeof body !== "object" || !body.payload || typeof body.payload !== "object") {
      return new Response(JSON.stringify({ error: "A valid lesson-generation payload is required." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const upstream = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(body.payload),
      }
    );

    const responseText = await upstream.text();
    return new Response(responseText, {
      status: upstream.status,
      headers: {
        "Content-Type": upstream.headers.get("Content-Type") || "application/json",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({
      error: error instanceof Error ? error.message : "The Gemini request could not be completed.",
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
};
