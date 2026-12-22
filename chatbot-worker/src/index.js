import OpenAI from "openai";
import prompt from "./prompt.js";

// const cors = {
//   "Access-Control-Allow-Origin": "evinwoon.com",
//   "Access-Control-Allow-Methods": "POST, OPTIONS",
//   "Access-Control-Allow-Headers": "Content-Type",
// };
const allowedOrigins = ["https://evinwoon.com", "http://localhost:8080","https://www.evinwoon.com"]

function corsHeaders(request) {
  const origin = request.headers.get("Origin");
  return {
    "Access-Control-Allow-Origin": allowedOrigins.includes(origin)
      ? origin
      : allowedOrigins[0],
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    Vary: "Origin",
  };
}

export default {
  async fetch(request, env, ctx) {
    const cors = corsHeaders(request);
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    try {
      const { messages } = await request.json();

      if (!Array.isArray(messages)) {
        return Response.json(
          { reply: "Bad request" },
          { status: 400, headers: cors },
        );
      }

      const history = messages
        .filter((m) => m.role == "user" || m.role == "assistant")
        .slice(-10)
        .map((m) => ({
          role: m.role,
          content: String(m.content).slice(0, 2000),
        }));

      const client = new OpenAI({
        apiKey: env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1",
      });

      const response = await client.responses.create({
        model: "openai/gpt-oss-120b",
        instructions: prompt,
        input: history,
      });
      console.log(response)
      return Response.json({ reply: response.output_text }, { headers: cors });
    } catch (err) {
      console.error(err);
      return Response.json(
        { reply: "Sorry, something went wrong." },
        { status: 500, headers: cors },
      );
    }
  },
};
