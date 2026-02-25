import { Request, Response } from "express";
import { reminderQueue } from "../jobs/reminder.job";

export const createReminder = async (req: Request, res: Response) => {
    try {
        const { userId, time, medicine } = req.body;

        if (!time || !medicine) {
            return res.status(400).json({ error: "Missing time or medicine in request." });
        }

        const scheduledTime = new Date(time).getTime();
        const delay = scheduledTime - Date.now();

        if (delay < 0) {
            return res.status(400).json({ error: "Reminder time must be in the future." });
        }

        await reminderQueue.add("medicine-reminder", {
            userId: userId || "anonymous",
            medicine
        }, {
            delay
        });

        res.status(200).json({ success: true, message: `Reminder successfully scheduled for ${medicine}.` });
    } catch (error: any) {
        res.status(500).json({ error: error.message || "Failed to schedule reminder." });
    }
};
