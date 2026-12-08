
const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const intentSchema = z.object({
  intent: z.enum([
    "view_orders",
    "update_order",
    "view_customers",
    "generate_report",
    "unknown"
  ]),
  description: z.string(),
  parameters: z.object({
    city: z.string().nullable().optional(),
    status: z.enum(["completed", "pending", "failed"]).nullable().optional(),
    orderId: z.string().nullable().optional(),
    newStatus: z.enum(["completed", "pending", "failed"]).nullable().optional()
  })
});

const parseUserIntent = async (userPrompt) => {
  if (!userPrompt || typeof userPrompt !== "string") {
    throw new Error("A valid command is required");
  }

  if (userPrompt.length > 1000) {
    throw new Error("Command is too long");
  }

  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `
You are the intent detection engine for IntentFlow AI.

Convert the user's business command into JSON.

Return EXACTLY this structure:

{
  "intent": "view_orders",
  "description": "Description of the requested action",
  "parameters": {
    "city": "Mumbai",
    "status": "pending",
    "orderId": null,
    "newStatus": null
  }
}

Allowed intents:
- view_orders
- update_order
- view_customers
- generate_report
- unknown

Rules:
1. Never execute actions.
2. Never invent missing order IDs.
3. Unsupported commands must use unknown.
4. Missing parameter values must be null.
5. Always include description and parameters.
6. Return only valid JSON.

User command: ${userPrompt}
    `,
    config: {
      responseMimeType: "application/json",
      temperature: 0
    }
  });

  const rawResult = response.text;

  if (!rawResult) {
    throw new Error("Gemini returned an empty response");
  }

  const parsedResult = intentSchema.safeParse(JSON.parse(rawResult));

  if (!parsedResult.success) {
    console.error("Gemini raw response:", rawResult);
    console.error("Validation issues:", parsedResult.error.issues);

    throw new Error("AI returned an invalid intent structure");
  }

  return parsedResult.data;
};

module.exports = { parseUserIntent };
