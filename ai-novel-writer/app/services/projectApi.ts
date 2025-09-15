"use server";

import type { Project, Chapter } from "../types";
import { prisma } from "../prisma";

export async function getProjects(): Promise<Project[]> {
    try {
        const projects = await prisma.project.findMany({
            orderBy: { createdAt: "desc" },
        });
        return projects;
    } catch (error) {
        throw new Error("Failed to fetch projects");
    }
}

export async function createProject(title: string): Promise<Project> {
    try {
        const project = await prisma.project.create({
            data: {
                title,
                content: "", // 添加默认内容
            },
        });
        return project;
    } catch (error) {
        throw new Error("Failed to create project");
    }
}

export async function getProject(id: number): Promise<Project> {
    try {
        const project = await prisma.project.findUnique({
            where: { id },
        });

        if (!project) {
            throw new Error("Project not found");
        }

        return project;
    } catch (error) {
        throw new Error("Failed to fetch project");
    }
}

export async function updateProject(id: number, data: Partial<Project>): Promise<Project> {
    try {
        const project = await prisma.project.update({
            where: { id },
            data,
        });
        return project;
    } catch (error) {
        throw new Error("Failed to update project");
    }
}