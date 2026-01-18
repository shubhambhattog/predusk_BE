// src/routes/search.routes.js
import { Router } from "express";
import { db } from "../db/index.js";
import { projects, skills, work } from "../db/schema.js";
import { ilike, or } from "drizzle-orm";

const router = Router();

// GET /search?q=query - Search across projects, skills, and work
router.get("/", async (req, res) => {
    try {
        const { q } = req.query;

        if (!q) {
            return res.status(400).json({ error: "Query parameter 'q' is required" });
        }

        const searchPattern = `%${q}%`;

        // Search projects
        const matchedProjects = await db
            .select()
            .from(projects)
            .where(
                or(
                    ilike(projects.title, searchPattern),
                    ilike(projects.description, searchPattern)
                )
            );

        // Search skills
        const matchedSkills = await db
            .select()
            .from(skills)
            .where(ilike(skills.name, searchPattern));

        // Search work
        const matchedWork = await db
            .select()
            .from(work)
            .where(
                or(
                    ilike(work.company, searchPattern),
                    ilike(work.role, searchPattern),
                    ilike(work.description, searchPattern)
                )
            );

        res.json({
            query: q,
            results: {
                projects: matchedProjects,
                skills: matchedSkills,
                work: matchedWork,
            },
            counts: {
                projects: matchedProjects.length,
                skills: matchedSkills.length,
                work: matchedWork.length,
                total: matchedProjects.length + matchedSkills.length + matchedWork.length,
            },
        });
    } catch (err) {
        console.error("Error searching:", err);
        res.status(500).json({ error: "Search failed" });
    }
});

export default router;
