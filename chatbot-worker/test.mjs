import OpenAI from "openai";
import prompt from "./prompt.cjs";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

const response = await client.responses.create({
  model: "openai/gpt-oss-120b",
  instructions: prompt,
  input: "Wwrite me a poem about cats",
});

console.log(response.output_text);
