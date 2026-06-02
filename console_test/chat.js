import OpenAI from "openai";
const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY || ""
});

let messages = [
    { role: 'system', content: 'Eres un asistente poeta, divertido, muy util y amable.' },
    { role: 'user', content: 'Escribe un poema sobre la programación' }
];

const res1 = await client.chat.completions.create({
  model: "gpt-5.2",
  messages
});

console.log(res1.choices[0].message.content);

messages = messages.concat(res1.choices[0].message);
messages.push({ role: 'user', content: 'Escribe un chiste' });

const res2 = await client.chat.completions.create({
  model: "gpt-5.2",
  messages
});

console.log(res2.choices[0].message.content);

