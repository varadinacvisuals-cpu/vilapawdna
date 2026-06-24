// VilaDNA analysis backend — keeps the API key server-side.
// Set ANTHROPIC_API_KEY in Netlify → Site settings → Environment variables.
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    return { statusCode: 500, body: JSON.stringify({ error: "Missing ANTHROPIC_API_KEY env var" }) };
  }
  try {
    const { content } = JSON.parse(event.body || "{}");
    if (!Array.isArray(content)) {
      return { statusCode: 400, body: JSON.stringify({ error: "Bad request: content[] required" }) };
    }
    const resp = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": key,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5",
        max_tokens: 1200,
        messages: [{ role: "user", content }],
      }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      return { statusCode: resp.status, body: JSON.stringify({ error: (data.error && data.error.message) || "API error" }) };
    }
    const text = (data.content || []).map((b) => b.text || "").join("");
    return {
      statusCode: 200,
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text }),
    };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: String(e) }) };
  }
};
