// src/routes/profile.routes.js
import { Router } from "express";
import { db } from "../db/index.js";
import { profile } from "../db/schema.js";
import { eq } from "drizzle-orm";

const router = Router();

// GET /profile - Get profile
router.get("/", async (req, res) => {
    try {
        const [data] = await db.select().from(profile).limit(1);

        if (!data) {
            return res.status(404).json({ error: "Profile not found" });
        }

        res.json({
            name: data.name,
            email: data.email,
            education: data.education,
            links: {
                github: data.github,
                linkedin: data.linkedin,
                portfolio: data.portfolio,
            },
        });
    } catch (err) {
        console.error("Error fetching profile:", err);
        res.status(500).json({ error: "Failed to fetch profile" });
    }
});

// POST /profile - Create or update profile
router.post("/", async (req, res) => {
    try {
        const { name, email, education, links } = req.body;

        if (!name || !email) {
            return res.status(400).json({ error: "Name and email are required" });
        }

        const [existing] = await db.select().from(profile).limit(1);

        if (existing) {
            // Update existing
            const [updated] = await db
                .update(profile)
                .set({
                    name,
                    email,
                    education,
                    github: links?.github,
                    linkedin: links?.linkedin,
                    portfolio: links?.portfolio,
                    updatedAt: new Date(),
                })
                .where(eq(profile.id, existing.id))
                .returning();

            return res.json(updated);
        }

        // Create new
        const [created] = await db
            .insert(profile)
            .values({
                name,
                email,
                education,
                github: links?.github,
                linkedin: links?.linkedin,
                portfolio: links?.portfolio,
            })
            .returning();

        res.status(201).json(created);
    } catch (err) {
        console.error("Error saving profile:", err);
        res.status(500).json({ error: "Failed to save profile" });
    }
});

export default router;
