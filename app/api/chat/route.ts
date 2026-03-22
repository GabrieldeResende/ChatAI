import { chatWithGemini } from "@/lib/gemini";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const { message } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    const response = await chatWithGemini(message);
    return NextResponse.json({ response });
  } catch (error) {
    console.error("Error", error);
    return NextResponse.json(
      { message: "Failed to process message" },
      { status: 500 },
    );
  }
}
