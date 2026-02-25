import { Queue, Worker } from "bullmq";
import redis from "../config/redis";

// Create the unified Reminder Queue
export const reminderQueue = new Queue("medicine-reminder", {
    connection: redis
});

// Setup the Worker that will process scheduled reminders automatically
export const reminderWorker = new Worker("medicine-reminder", async job => {
    const { userId, medicine } = job.data;
    console.log(`[Reminder triggered] User ${userId}, time to take your medication: ${medicine}`);

    // Real implementation would use node-mailer, twilio SMS, or WebPush here.

}, { connection: redis });

reminderWorker.on("completed", job => {
    console.log(`Job ${job.id} completed successfully`);
});

reminderWorker.on("failed", (job, err) => {
    console.log(`Job ${job?.id} failed strongly with ${err.message}`);
});
