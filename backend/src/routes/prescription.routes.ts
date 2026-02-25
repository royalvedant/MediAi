import express from "express";
import multer from "multer";
import { uploadPrescription, handleDemoPrescription } from "../controllers/prescription.controller";

const router = express.Router();
// Multer setup for handling multipart/form-data
const upload = multer({ dest: "uploads/" });

router.post("/upload", upload.single("file"), uploadPrescription);
router.get("/demo", handleDemoPrescription);

export default router;
