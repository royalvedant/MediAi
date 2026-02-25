import { Request, Response } from "express";
import { extractTextFromImage } from "../services/ocr.service";
import { analyzeMedicalText } from "../services/ai.service";

export const analyzeReport = async (req: Request, res: Response) => {
    try {
        const filePath = req.file?.path;

        if (!filePath) {
            return res.status(400).json({ error: "No report file uploaded." });
        }

        const text = await extractTextFromImage(filePath);

        // AI parses the raw report text into structured lab insights
        const aiResponse = await analyzeMedicalText(`
      The following is a medical laboratory report. Extract actionable insights,
      flag any abnormal values, and explain them in simple terms. \n\n ${text}
    `);

        res.status(200).json({ success: true, analysis: aiResponse });
    } catch (error: any) {
        res.status(500).json({ error: error.message || "Failed to analyze medical report." });
    }
};
