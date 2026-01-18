// src/routes/work.routes.js
import { Router } from "express";
import { db } from "../db/index.js";
import { work } from "../db/schema.js";

const router = Router();

// GET /work - Get all work experience
router.get("/", async (req, res) => {
    try {
        const data = await db.select().from(work);
        res.json(data);
    } catch (err) {
        console.error("Error fetching work:", err);
        res.status(500).json({ error: "Failed to fetch work experience" });
    }
});

// POST /work - Create work experience
router.post("/", async (req, res) => {
    try {
        const { company, role, duration, description } = req.body;

        if (!company || !role) {
            return res.status(400).json({ error: "Company and role are required" });
        }

        const [created] = await db
            .insert(work)
            .values({ company, role, duration, description })
            .returning();

        res.status(201).json(created);
    } catch (err) {
        console.error("Error creating work:", err);
        res.status(500).json({ error: "Failed to create work experience" });
    }
});

export default router;
