import { Request, Response } from "express";
import openai from "../config/openai";

export const translateContent = async (req: Request, res: Response) => {
    try {
        const { text, language } = req.body;

        if (!text || !language) {
            return res.status(400).json({ error: "Text and language are required." });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a specialized medical translator. Ensure terminology remains accurate." },
                { role: "user", content: `Translate the following medical text precisely into ${language}:\n\n${text}` }
            ],
            temperature: 0.1
        });

        res.status(200).json({ success: true, translation: completion.choices[0].message.content });
    } catch (error: any) {
        res.status(500).json({ error: "Failed to translate content." });
    }
};

export const medicalChat = async (req: Request, res: Response) => {
    try {
        const { message } = req.body;

        if (!message) {
            return res.status(400).json({ error: "Message is required." });
        }

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful and empathetic medical assistant AI. Provide supportive, general medical knowledge but always advise consulting a real doctor." },
                { role: "user", content: message }
            ],
            temperature: 0.5
        });

        res.status(200).json({ success: true, reply: completion.choices[0].message.content });
    } catch (error: any) {
        res.status(500).json({ error: "Chat connection failed." });
    }
};
