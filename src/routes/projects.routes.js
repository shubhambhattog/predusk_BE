// src/routes/projects.routes.js
import { Router } from "express";
import { db } from "../db/index.js";
import { projects, projectSkills, skills } from "../db/schema.js";
import { eq, ilike, sql } from "drizzle-orm";

const router = Router();

// GET /projects - Get all projects (with optional skill filter)
router.get("/", async (req, res) => {
    try {
        const { skill } = req.query;

        // Get all projects
        let projectsData = await db.select().from(projects);

        // If skill filter is provided, filter projects
        if (skill) {
            const [matchedSkill] = await db
                .select()
                .from(skills)
                .where(ilike(skills.name, `%${skill}%`))
                .limit(1);

            if (!matchedSkill) {
                return res.json([]);
            }

            const projectIdsWithSkill = await db
                .select({ projectId: projectSkills.projectId })
                .from(projectSkills)
                .where(eq(projectSkills.skillId, matchedSkill.id));

            const ids = projectIdsWithSkill.map(p => p.projectId);
            projectsData = projectsData.filter(p => ids.includes(p.id));
        }

        // Enrich with skills for each project
        const enrichedProjects = await Promise.all(
            projectsData.map(async (project) => {
                const projectSkillsData = await db
                    .select({ name: skills.name })
                    .from(projectSkills)
                    .innerJoin(skills, eq(projectSkills.skillId, skills.id))
                    .where(eq(projectSkills.projectId, project.id));

                return {
                    ...project,
                    skills: projectSkillsData.map(s => s.name),
                };
            })
        );

        res.json(enrichedProjects);
    } catch (err) {
        console.error("Error fetching projects:", err);
        res.status(500).json({ error: "Failed to fetch projects" });
    }
});

// POST /projects - Create a project
router.post("/", async (req, res) => {
    try {
        const { title, description, link, skills: skillNames } = req.body;

        if (!title) {
            return res.status(400).json({ error: "Title is required" });
        }

        // Create project
        const [created] = await db
            .insert(projects)
            .values({ title, description, link })
            .returning();

        // Link skills if provided
        if (skillNames && Array.isArray(skillNames)) {
            for (const skillName of skillNames) {
                // Find or create skill
                let [existingSkill] = await db
                    .select()
                    .from(skills)
                    .where(eq(skills.name, skillName))
                    .limit(1);

                if (!existingSkill) {
                    [existingSkill] = await db
                        .insert(skills)
                        .values({ name: skillName })
                        .returning();
                }

                // Create link
                await db.insert(projectSkills).values({
                    projectId: created.id,
                    skillId: existingSkill.id,
                });
            }
        }

        res.status(201).json({ ...created, skills: skillNames || [] });
    } catch (err) {
        console.error("Error creating project:", err);
        res.status(500).json({ error: "Failed to create project" });
    }
});

export default router;
