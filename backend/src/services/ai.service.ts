import openai from "../config/openai";

export const analyzeMedicalText = async (text: string) => {
    try {
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini", // Using fast mini model for structural parsing
            messages: [
                {
                    role: "system",
                    content: "You are a highly accurate, certified medical AI assistant. Your job is to extract medical information into a clean JSON structure."
                },
                {
                    role: "user",
                    content: `
Extract structured JSON from the following prescription or medical text:
{
  "medicines": [],
  "dosage": [],
  "frequency": [],
  "duration": [],
  "sideEffects": [],
  "explanation": ""
}

Text:
${text}
          `
                }
            ],
            temperature: 0,
            response_format: { type: "json_object" }
        });

        const result = completion.choices[0].message.content;
        return result ? JSON.parse(result) : null;
    } catch (error) {
        console.error("AI Analysis Failed:", error);
        throw new Error("Failed to analyze medical text using AI.");
    }
};
