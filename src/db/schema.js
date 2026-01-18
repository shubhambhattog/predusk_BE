// src/db/schema.js
import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

// Profile table (single row for your profile)
export const profile = pgTable("profile", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    education: text("education"),
    github: text("github"),
    linkedin: text("linkedin"),
    portfolio: text("portfolio"),
    createdAt: timestamp("created_at").defaultNow(),
    updatedAt: timestamp("updated_at").defaultNow(),
});

// Skills table
export const skills = pgTable("skills", {
    id: serial("id").primaryKey(),
    name: text("name").notNull().unique(),
});

// Projects table
export const projects = pgTable("projects", {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    description: text("description"),
    link: text("link"),
    createdAt: timestamp("created_at").defaultNow(),
});

// Project-Skills junction table (many-to-many)
export const projectSkills = pgTable("project_skills", {
    id: serial("id").primaryKey(),
    projectId: integer("project_id").references(() => projects.id, { onDelete: "cascade" }).notNull(),
    skillId: integer("skill_id").references(() => skills.id, { onDelete: "cascade" }).notNull(),
});

// Work experience table
export const work = pgTable("work", {
    id: serial("id").primaryKey(),
    company: text("company").notNull(),
    role: text("role").notNull(),
    duration: text("duration"),
    description: text("description"),
    createdAt: timestamp("created_at").defaultNow(),
});
