import express from "express";
import cors from "cors";
import prescriptionRoutes from "./routes/prescription.routes";
import reportRoutes from "./routes/report.routes";
import coreRoutes from "./routes/core.routes";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve uploaded files securely (basic example)
app.use("/uploads", express.static("uploads"));

// API Routes
app.use("/api/v1/prescription", prescriptionRoutes);
app.use("/api/v1/report", reportRoutes);
app.use("/api/v1", coreRoutes);

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok", message: "MediCore API is running." });
});

export default app;
