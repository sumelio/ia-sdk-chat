import OpenAI from "openai";

const openai = new OpenAI({
    log: "debug",
  apiKey: process.env.OPENAI_API_KEY || "",
});

console.log(openai);

