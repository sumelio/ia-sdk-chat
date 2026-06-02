import OpenAI from "openai";
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || ""
});

const stream = await client.responses.create({
  model: "gpt-5.2",
  input: "Escribe una pequeña oración al estilo Jorge Velosa, en español sobre un niño que encuentra un ñeque en el río.",
  stream: true,
});

for await (const event of stream) {
    if (event.type === "response.output_text.delta") {
        process.stdout.write(event.delta);
    }
}
console.log("\n");
