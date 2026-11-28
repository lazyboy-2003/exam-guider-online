// Cloudflare Worker: keeps your API key secret. Set secret ANTHROPIC_API_KEY in the dashboard.
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};
export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: CORS });
    if (req.method !== "POST") return new Response("POST only", { status: 405, headers: CORS });
    let body;
    try { body = await req.json(); } catch { return new Response("bad json", { status: 400, headers: CORS }); }
    const prompt = String(body.prompt || "").slice(0, 8000);
    if (!prompt) return new Response("empty", { status: 400, headers: CORS });
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5-5",
        max_tokens: 6000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    if (!r.ok) return new Response("upstream error", { status: r.status === 429 ? 429 : 502, headers: CORS });
    const d = await r.json();
    const text = (d.content || []).filter(c => c.type === "text").map(c => c.text).join("\n");
    return new Response(JSON.stringify({ text }), { headers: { ...CORS, "Content-Type": "application/json" } });
  },
};