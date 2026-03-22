import { GoogleGenerativeAI } from "@google/generative-ai";

const genAi = new GoogleGenerativeAI(
  process.env.NEXT_PUBLIC_GEMINI_API_KEY || "",
);

export async function chatWithGemini(message: string): Promise<string> {
  const model = genAi.getGenerativeModel({ model: "gemini-3-flash-preview" });
  const result = await model.generateContent(message);
  const response = result.response;
  return response.text();
}
