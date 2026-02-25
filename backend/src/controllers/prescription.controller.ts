import { Request, Response } from "express";
import { extractTextFromImage } from "../services/ocr.service";
import { analyzeMedicalText } from "../services/ai.service";
import prisma from "../config/prisma";

export const uploadPrescription = async (req: Request, res: Response) => {
    try {
        const filePath = req.file?.path;

        if (!filePath) {
            return res.status(400).json({ error: "No file uploaded." });
        }

        // Step 1: Run OCR on the image
        const text = await extractTextFromImage(filePath);

        // Step 2: Use AI to structure the medical text
        const aiResult = await analyzeMedicalText(text);

        // Step 3: Save to Database
        const prescription = await prisma.prescription.create({
            data: {
                userId: req.body.userId || "anonymous", // In a real app this comes from JWT middleware
                content: text,
                analysis: JSON.stringify(aiResult),
            }
        });

        res.status(200).json({ success: true, prescription, aiResult });
    } catch (error: any) {
        res.status(500).json({ error: error.message || "Failed to process prescription." });
    }
};

export const handleDemoPrescription = async (req: Request, res: Response) => {
    // Simulating an AI result for the Try Demo button
    res.json({
        message: "Demo analysis successful.",
        aiResult: {
            medicines: ["Paracetamol", "Amoxicillin"],
            dosage: ["500mg", "250mg"],
            frequency: ["Twice a day", "Once a day after food"],
            duration: ["3 days", "5 days"],
            sideEffects: ["Nausea", "Dizziness"],
            explanation: "Paracetamol helps reduce your current fever and pain. Amoxicillin is prescribed to clear a suspected bacterial infection. Take Amoxicillin with meals to prevent stomach upset."
        }
    });
};
