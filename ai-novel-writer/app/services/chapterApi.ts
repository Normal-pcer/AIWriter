"use server";

import type { Project, Chapter } from "../types";
import { prisma } from "../prisma";

export async function getProjectChapters(projectId: number): Promise<Chapter[]> {
    try {
        const chapters = await prisma.chapter.findMany({
            where: {
                projectId,
                parentId: null, // 只获取顶级章节
            },
            orderBy: { orderIndex: "asc" },
        });
        return chapters;
    } catch (error) {
        throw new Error("Failed to fetch chapters");
    }
}

export async function getChapterChildren(chapterId: number): Promise<Chapter[]> {
    try {
        const chapters = await prisma.chapter.findMany({
            where: { parentId: chapterId },
            orderBy: { orderIndex: "asc" },
        });
        return chapters;
    } catch (error) {
        throw new Error("Failed to fetch chapter children");
    }
}

export async function getChapter(chapterId: number): Promise<Chapter> {
    try {
        const chapter = await prisma.chapter.findUnique({
            where: { id: chapterId },
        });
        if (!chapter) {
            throw new Error("Chapter not found");
        }
        return chapter;
    } catch (error) {
        throw new Error("Failed to fetch chapter");
    }
}

export async function createChapter(data: Partial<Chapter>): Promise<Chapter> {
    try {
        // 计算新的orderIndex
        const maxOrder = await prisma.chapter.aggregate({
            where: {
                projectId: data.projectId,
                parentId: data.parentId || null,
            },
            _max: { orderIndex: true },
        });

        const chapter = await prisma.chapter.create({
            data: {
                title: data.title || "New Chapter",
                content: data.content || "",
                projectId: data.projectId!,
                parentId: data.parentId,
                orderIndex: (maxOrder._max.orderIndex || 0) + 1,
            },
        });
        return chapter;
    } catch (error) {
        throw new Error("Failed to create chapter");
    }
}

export async function updateChapter(id: number, data: Partial<Chapter>): Promise<Chapter> {
    try {
        const chapter = await prisma.chapter.update({
            where: { id },
            data: {
                title: data.title,
                content: data.content,
                orderIndex: data.orderIndex,
            },
        });
        return chapter;
    } catch (error) {
        throw new Error("Failed to update chapter");
    }
}

export async function deleteChapter(id: number): Promise<void> {
    try {
        await prisma.chapter.delete({
            where: { id },
        });
    } catch (error) {
        throw new Error("Failed to delete chapter");
    }
}
