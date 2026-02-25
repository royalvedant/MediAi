import Tesseract from "tesseract.js";

/**
 * Extracts text from a given image using Tesseract.js OCR
 * @param path Local path to the image file
 * @returns Extracted string
 */
export const extractTextFromImage = async (path: string): Promise<string> => {
    try {
        const result = await Tesseract.recognize(path, "eng", {
            logger: m => console.log(m) // Optional logging for long jobs
        });
        return result.data.text;
    } catch (error) {
        console.error("OCR Extraction Failed:", error);
        throw new Error("Failed to extract medical text from the provided image.");
    }
};
