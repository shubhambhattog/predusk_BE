// src/index.js
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import healthRoutes from "./routes/health.routes.js";
import profileRoutes from "./routes/profile.routes.js";
import skillsRoutes from "./routes/skills.routes.js";
import projectsRoutes from "./routes/projects.routes.js";
import workRoutes from "./routes/work.routes.js";
import searchRoutes from "./routes/search.routes.js";

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());

// CORS configuration for development and production
const allowedOrigins = [
    "http://localhost:3000",
    process.env.FRONTEND_URL,
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        // Allow requests with no origin (mobile apps, curl, etc.)
        if (!origin) return callback(null, true);
        if (allowedOrigins.includes(origin)) {
            return callback(null, true);
        }
        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
}));
app.use(morgan("dev"));
app.use(express.json());

// Routes
app.use("/health", healthRoutes);
app.use("/profile", profileRoutes);
app.use("/skills", skillsRoutes);
app.use("/projects", projectsRoutes);
app.use("/work", workRoutes);
app.use("/search", searchRoutes);

// Root
app.get("/", (req, res) => {
    res.json({
        name: "Me-API Playground",
        version: "1.0.0",
        author: "Shubham Bhattog",
        endpoints: ["/health", "/profile", "/skills", "/projects", "/work", "/search"],
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
});

// Error handler
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
});

app.listen(PORT, () => {
    console.log(`✓ Server running on http://localhost:${PORT}`);
});
