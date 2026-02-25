import express from "express";
import { generateDietPlan } from "../controllers/diet.controller";
import { createReminder } from "../controllers/reminder.controller";
import { searchHospital } from "../controllers/hospital.controller";
import { compareMedicine } from "../controllers/medicine.controller";
import { translateContent, medicalChat } from "../controllers/chat.controller";

const router = express.Router();

// Combined core endpoints for simplicity
router.post("/diet/generate", generateDietPlan);
router.post("/reminder/create", createReminder);
router.get("/hospital/search", searchHospital);
router.get("/medicine/compare", compareMedicine);

// NLP endpoints
router.post("/translate", translateContent);
router.post("/chat", medicalChat);

export default router;
