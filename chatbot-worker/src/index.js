import OpenAI from "openai";
import prompt from "./prompt.js";

const cors = {
  "Access-Control-Allow-Origin": "evinwoon.com",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default {
  async fetch(request, env, ctx) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    try {
      const { message } = await request.json();

      const client = new OpenAI({
        apiKey: env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1",
      });

      const response = await client.responses.create({
        model: "openai/gpt-oss-120b",
        instructions: prompt,
        input: message,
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
