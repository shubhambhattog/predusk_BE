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

    // 1. Seed Profile (SHUBHAM BHATT)
    const [myProfile] = await db
        .insert(profile)
        .values({
            name: "Shubham Bhatt",
            email: "shubhambhatt2206@gmail.com",
            education: "B.Tech ECE with Minor in AI & ML, NIT Delhi (2023-2027)",
            github: "https://github.com/shubhambhattog",
            linkedin: "https://www.linkedin.com/in/shubhambhattog/",
            portfolio: "https://shubhambhatt.dev",
        })
        .returning();
    console.log("✓ Profile seeded");

    // 2. Seed Skills
    const skillNames = [
        // Languages
        "C/C++",
        "Java",
        "Python",
        "JavaScript",
        "SQL",
        // Frameworks/Libraries
        "React",
        "Next.js",
        "Node.js",
        "Express.js",
        "FastAPI",
        "Tailwind CSS",
        // Databases
        "MongoDB",
        "PostgreSQL",
        "Neo4j",
        "Qdrant",
        "Redis",
        // AI/ML
        "LangChain",
        "OpenAI API",
        "Vector Embeddings",
        "RAG Systems",
        // DevOps & Tools
        "Git",
        "Docker",
        "Kubernetes",
        "AWS",
        "RabbitMQ",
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

    // 3. Seed Projects
    const projectsData = [
        {
            title: "FetchJobs",
            description: "Production-ready job aggregation platform with event-driven architecture (Python → RabbitMQ → Node.js → PostgreSQL), AI-powered job parser using Gemini API, Dodo Payments integration with HMAC-SHA256 webhook verification, deployed on Azure and Vercel with 99.9% uptime",
            link: "https://fetchjobs.in",
            skills: ["Next.js", "Node.js", "Python", "PostgreSQL", "RabbitMQ", "Redis", "Docker"],
        },
        {
            title: "StudyNotion",
            description: "Full-stack EdTech platform with Razorpay payment gateway, JWT authentication, role-based authorization (Student/Instructor/Admin), Cloudinary video upload, course progress tracking, and rating/review system",
            link: "https://github.com/shubhambhattog/StudyNotion",
            skills: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
        },
        {
            title: "Me-API Playground",
            description: "RESTful personal profile API demonstrating backend fundamentals: proper schema design, filtering queries, search functionality, and deployment",
            link: "https://predusk-fe.vercel.app",
            skills: ["Node.js", "Express.js", "PostgreSQL", "Next.js", "Tailwind CSS"],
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

    // 4. Seed Work Experience
    const workData = [
        {
            company: "CareSetu",
            role: "Frontend Dev Intern",
            duration: "May 2025 - Aug 2025",
            description: "Developed Google Maps-based hospital location picker reducing onboarding time by 25%. Automated contact form validation with 40% decrease in invalid submissions. Refactored React components for 20% improvement in page load speed. Collaborated using Git and Agile practices.",
        },
        {
            company: "Training and Placement Cell, NITD",
            role: "Coordinator",
            duration: "Jun 2020 - Present",
            description: "Coordinated placement drives, managed databases, and mentored juniors on technical topics.",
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
