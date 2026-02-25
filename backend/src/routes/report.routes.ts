import express from "express";
import multer from "multer";
import { analyzeReport } from "../controllers/report.controller";

const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("file"), analyzeReport);

export default router;
