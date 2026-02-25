import { Request, Response } from "express";

export const searchHospital = async (req: Request, res: Response) => {
    try {
        const { location } = req.query;

        if (!location) {
            return res.status(400).json({ error: "Location parameter is required." });
        }

        const apiKey = process.env.GOOGLE_PLACES_API_KEY;
        if (!apiKey) {
            return res.status(500).json({ error: "Server missing Google Places configuration." });
        }

        const mapResponse = await fetch(
            `https://maps.googleapis.com/maps/api/place/textsearch/json?query=hospitals+in+${location}&key=${apiKey}`
        );

        const data = await mapResponse.json();

        // We only return highly rated hospitals based on real logic
        const sortedHospitals = data.results
            .filter((h: any) => h.rating && h.rating > 3.8)
            .sort((a: any, b: any) => b.rating - a.rating)
            .slice(0, 5);

        res.status(200).json({ success: true, results: sortedHospitals });
    } catch (error: any) {
        res.status(500).json({ error: "Failed to fetch hospitals." });
    }
};
