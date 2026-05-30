import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const getStudyTip = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      subjects: z.array(z.string()).max(10).optional(),
      completed: z.number().int().nonnegative().optional(),
      total: z.number().int().nonnegative().optional(),
    }),
  )
  .handler(async ({ data }) => {
    const apiKey = process.env.LOVABLE_API_KEY;
    if (!apiKey) throw new Error("AI gateway not configured");

    const context = `Student is studying: ${
      data.subjects?.join(", ") || "general subjects"
    }. Tasks completed: ${data.completed ?? 0}/${data.total ?? 0}.`;

    const res = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content:
              "You are a friendly study coach for students. Give one short, practical, encouraging study tip (2-3 sentences). Be specific and actionable.",
          },
          { role: "user", content: `Give me a personalised study tip. Context: ${context}` },
        ],
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`AI request failed: ${res.status} ${text}`);
    }
    const json = await res.json();
    const tip = json.choices?.[0]?.message?.content ?? "Stay focused and take breaks!";
    return { tip };
  });