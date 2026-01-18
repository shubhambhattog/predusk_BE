// src/db/seed.js
import "dotenv/config";
import { db } from "./index.js";
import { profile, skills, projects, projectSkills, work } from "./schema.js";

async function seed() {
    console.log("🌱 Starting seed...");

    // Clear existing data
    await db.delete(projectSkills);
    await db.delete(projects);
    await db.delete(skills);
    await db.delete(work);
    await db.delete(profile);

    // 1. Seed Profile (YOUR DATA)
    const [myProfile] = await db
        .insert(profile)
        .values({
            name: "Shubham Bhattog",
            email: "shubhambhattog@gmail.com",
            education: "B.Tech Computer Science",
            github: "https://github.com/shubhambhattog",
            linkedin: "https://linkedin.com/in/shubhambhattog",
            portfolio: "https://shubhambhattog.dev",
        })
        .returning();
    console.log("✓ Profile seeded");

    // 2. Seed Skills
    const skillNames = [
        "JavaScript",
        "TypeScript",
        "Python",
        "React",
        "Next.js",
        "Node.js",
        "Express",
        "PostgreSQL",
        "MongoDB",
        "RabbitMQ",
        "Docker",
        "Git",
        "Tailwind CSS",
        "Drizzle ORM",
    ];

    const createdSkills = await db
        .insert(skills)
        .values(skillNames.map((name) => ({ name })))
        .returning();
    console.log(`✓ ${createdSkills.length} skills seeded`);

    // Create skill name to ID map
    const skillMap = {};
    createdSkills.forEach((s) => {
        skillMap[s.name] = s.id;
    });

    // 3. Seed Projects (YOUR PROJECTS)
    const projectsData = [
        {
            title: "FetchJobs",
            description: "Job aggregation platform with Telegram integration, real-time notifications, and premium features",
            link: "https://fetchjobs.in",
            skills: ["Next.js", "Node.js", "PostgreSQL", "RabbitMQ", "TypeScript"],
        },
        {
            title: "Portfolio Website",
            description: "Personal portfolio built with Next.js and Tailwind CSS",
            link: "https://shubhambhattog.dev",
            skills: ["Next.js", "React", "Tailwind CSS", "TypeScript"],
        },
        {
            title: "Me-API Playground",
            description: "RESTful API to store and query personal profile data",
            link: "https://github.com/shubhambhattog/me-api",
            skills: ["Node.js", "Express", "PostgreSQL", "Drizzle ORM"],
        },
    ];

    for (const projectData of projectsData) {
        const [created] = await db
            .insert(projects)
            .values({
                title: projectData.title,
                description: projectData.description,
                link: projectData.link,
            })
            .returning();

        // Link skills
        for (const skillName of projectData.skills) {
            if (skillMap[skillName]) {
                await db.insert(projectSkills).values({
                    projectId: created.id,
                    skillId: skillMap[skillName],
                });
            }
        }
    }
    console.log(`✓ ${projectsData.length} projects seeded`);

    // 4. Seed Work Experience (YOUR WORK)
    const workData = [
        {
            company: "Your Company",
            role: "Software Engineer Intern",
            duration: "Jan 2025 - Present",
            description: "Building backend APIs and microservices",
        },
        {
            company: "Freelance",
            role: "Full Stack Developer",
            duration: "2024",
            description: "Built web applications for clients using React and Node.js",
        },
    ];

    await db.insert(work).values(workData);
    console.log(`✓ ${workData.length} work experiences seeded`);

    console.log("✅ Seed completed!");
    process.exit(0);
}

seed().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
