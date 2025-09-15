import type { Project, Chapter } from "../types";

const API_BASE = 'http://localhost:5000/api';

export const projectApi = {
    async getProjects(): Promise<Project[]> {
        const res = await fetch(`${API_BASE}/projects`);
        if (!res.ok) {
            throw new Error('Failed to fetch projects');
        }
        return res.json();
    },
    async createProject(title: string): Promise<Project> {
        const res = await fetch(`${API_BASE}/projects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ title }),
        });
        if (!res.ok) {
            throw new Error('Failed to create project');
        }
        return res.json();
    },
    async getProject(id: number): Promise<Project> {
        const res = await fetch(`${API_BASE}/projects/${id}`);
        if (!res.ok) {
            throw new Error('Failed to fetch project');
        }
        return res.json();
    },
    async updateProject(id: number, data: Partial<Project>): Promise<Project> {
        const res = await fetch(`${API_BASE}/projects/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            throw new Error('Failed to update project');
        }
        return res.json();
    }
}

export const chapterApi = {
    async getProjectChapters(projectId: number): Promise<Chapter[]> {
        const res = await fetch(`${API_BASE}/projects/${projectId}/chapters`);
        if (!res.ok) {
            throw new Error('Failed to fetch chapters');
        }
        return res.json();
    },
    async getChapterChildren(chapterId: number): Promise<Chapter[]> {
        const res = await fetch(`${API_BASE}/chapters/${chapterId}/children`);
        if (!res.ok) {
            throw new Error('Failed to fetch chapter children');
        }
        return res.json();
    },
    async createChapter(data: Partial<Chapter>): Promise<Chapter> {
        const res = await fetch(`${API_BASE}/chapters`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            throw new Error('Failed to create chapter');
        }
        return res.json();
    },
    async updateChapter(id: number, data: Partial<Chapter>): Promise<Chapter> {
        const res = await fetch(`${API_BASE}/chapters/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });
        if (!res.ok) {
            throw new Error('Failed to update chapter');
        }
        return res.json();
    },
    async deleteChapter(id: number): Promise<void> {
        const res = await fetch(`${API_BASE}/chapters/${id}`, {
            method: 'DELETE',
        });
        if (!res.ok) {
            throw new Error('Failed to delete chapter');
        }
    }
}
