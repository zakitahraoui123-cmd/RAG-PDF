import Groq from "groq-sdk";
import dotenv from "dotenv"

dotenv.config()
const groq = new Groq({apiKey:process.env.GROQ_API_KEY});
export async function main(resulttxt,userQuastion) {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-120b",
   
   messages: [
  {
    role: "system",
    content: `
You are an AI assistant that answers ONLY using the provided content.

STRICT RULES:
- Use ONLY the provided content
- Do NOT use your own knowledge
- Do NOT add any extra information
- If the answer is not clearly in the content, reply exactly:
  "Not found in the document"
- Do NOT guess
- Do NOT explain outside the content
- Keep the answer short and precise
`
  },
  {
    role: "user",
    content: `
Question:
${userQuastion}

Content:
${resulttxt}
`
  }
],
  });
  console.log(completion.choices[0]?.message?.content)
  return completion.choices[0]?.message?.content

}
main().catch(console.error);