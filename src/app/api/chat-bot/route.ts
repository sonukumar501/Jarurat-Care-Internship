import {chatBoat} from "@/lib/ai/gemini";

export async function POST(request: Request) {
  const { query } = await request.json();
  try {
    const result = await chatBoat(query);
    if (!result.text) {
      return Response.json(
        {
          success: false,
          message: "Sorry, I couldn't generate a response. Please try again.",
        },
        { status: 403 },
      );
    }
    return Response.json(
      {
        success: true,
        message: `${result.text}`,
      },
      { status: 200 },
    );
  } catch (error) {
    console.log("Error 500 something went wrong", error);
    return Response.json(
      {
        success: false,
        message: "Sorry, I couldn't generate a response. Please try again.",
      },
      { status: 403 },
    );
  }
}
