import { Request, Response } from "express";
import { analyzeMedicalText } from "../services/ai.service";
import openai from "../config/openai";

export const generateDietPlan = async (req: Request, res: Response) => {
    try {
        const { medicines } = req.body;

        if (!medicines || !Array.isArray(medicines)) {
            return res.status(400).json({ error: "Please provide an array of medicine names." });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "You are a clinical dietitian. Return a safe dietary guideline based on the patient's medications."
                },
                {
                    role: "user",
                    content: `Based on a patient taking these medicines: ${medicines.join(", ")}, give a brief, safe, structured Indian diet plan. Mention foods to eat, foods to avoid, and general hydration advice.`
                }
            ],
            temperature: 0.2
        });

        const dietGuidance = completion.choices[0].message.content;
        res.status(200).json({ success: true, guidance: dietGuidance });
    } catch (error: any) {
        res.status(500).json({ error: error.message || "Failed to generate diet guidance." });
    }
};
