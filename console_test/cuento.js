import OpenAI from "openai";
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || ""
});

const response = await client.responses.create({
  model: "gpt-5.2",
  input: "Escribe una pequeña oración al estilo Jorge Velosa, en español sobre un niño que encuentra un ñeque en el río.",
});

console.log(response.output_text);