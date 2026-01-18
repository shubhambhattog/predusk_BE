// src/routes/skills.routes.js
import { Router } from "express";
import { db } from "../db/index.js";
import { skills, projectSkills } from "../db/schema.js";
import { sql, desc } from "drizzle-orm";

const router = Router();

// GET /skills - Get all skills
router.get("/", async (req, res) => {
    try {
        const data = await db.select().from(skills);
        res.json(data);
    } catch (err) {
        console.error("Error fetching skills:", err);
        res.status(500).json({ error: "Failed to fetch skills" });
    }
});

// GET /skills/top - Get skills ordered by usage count
router.get("/top", async (req, res) => {
    try {
        const data = await db
            .select({
                id: skills.id,
                name: skills.name,
                projectCount: sql`COUNT(${projectSkills.projectId})`.as("project_count"),
            })
            .from(skills)
            .leftJoin(projectSkills, sql`${skills.id} = ${projectSkills.skillId}`)
            .groupBy(skills.id)
            .orderBy(desc(sql`COUNT(${projectSkills.projectId})`));

        res.json(data);
    } catch (err) {
        console.error("Error fetching top skills:", err);
        res.status(500).json({ error: "Failed to fetch top skills" });
    }
});

// POST /skills - Create a skill
router.post("/", async (req, res) => {
    try {
        const { name } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Skill name is required" });
        }

        const [created] = await db
            .insert(skills)
            .values({ name })
            .onConflictDoNothing()
            .returning();

        if (!created) {
            return res.status(409).json({ error: "Skill already exists" });
        }

        res.status(201).json(created);
    } catch (err) {
        console.error("Error creating skill:", err);
        res.status(500).json({ error: "Failed to create skill" });
    }
});

export default router;
