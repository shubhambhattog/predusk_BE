// src/routes/health.routes.js
import { Router } from "express";
import { checkConnection } from "../db/index.js";

const router = Router();

router.get("/", async (req, res) => {
    const dbHealthy = await checkConnection();

    res.status(dbHealthy ? 200 : 503).json({
        status: dbHealthy ? "ok" : "unhealthy",
        database: dbHealthy ? "connected" : "disconnected",
        timestamp: new Date().toISOString(),
    });
});

export default router;
