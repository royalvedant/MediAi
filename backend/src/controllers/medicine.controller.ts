import { Request, Response } from "express";

export const compareMedicine = async (req: Request, res: Response) => {
    try {
        const { name } = req.query;

        if (!name || typeof name !== "string") {
            return res.status(400).json({ error: "Medicine name query parameter is required." });
        }

        // Returning generated aggregator links as per blueprint
        const encodedName = encodeURIComponent(name);
        res.status(200).json({
            success: true,
            medicine: name,
            links: {
                tata1mg: `https://www.1mg.com/search/all?name=${encodedName}`,
                pharmeasy: `https://pharmeasy.in/search/all?name=${encodedName}`,
                netmeds: `https://www.netmeds.com/catalogsearch/result?q=${encodedName}`
            }
        });
    } catch (error: any) {
        res.status(500).json({ error: "Failed to generate comparison links." });
    }
};
