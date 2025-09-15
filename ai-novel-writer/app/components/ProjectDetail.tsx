'use client';

import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Chapter, Project } from "../types";
import * as chapterApi from "../services/chapterApi";
import * as projectApi from "../services/projectApi";
import ChapterNode from "./ChapterTreeNode";

const ProjectDetail: React.FC = () => {
    // 获取 url 中的 id 参数
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [project, setProject] = useState<Project | null>(null);
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [rootChapters, setRootChapters] = useState<Chapter[]>([]);

    const projectId = Number(id);

    // 加载项目
    useEffect(() => {
        (async () => {
            if (isNaN(projectId)) return;
            try {
                setLoading(true);
                const data = await projectApi.getProject(projectId);
                setProject(data);
                setTitle(data.title);
                setContent(data.content);
            } catch (err) {
                if (err instanceof Error) setError(err.message);
                else setError("Unknown error");
                navigate("/");
            } finally {
                setLoading(false);
            }
        })();

        // 加载章节信息
        (async () => {
            try {
                const data = await chapterApi.getChapterChildren(Number(id));
                setRootChapters(data);
            } catch (err) {
                if (err instanceof Error) setError(err.message);
                else setError("Unknown error");
            }
        })();
    }, [id, navigate]);

    const handleSave = async () => {
        if (!project) return;
        setSaving(true);
        setError(null);

        try {
            const updated = await projectApi.updateProject(project.id, { title, content });
            setProject(updated);
            setEditing(false);
        } catch (err) {
            if (err instanceof Error) setError(err.message);
            else setError("Unknown error");
        } finally {
            setSaving(false);
        }
    };

    const append = async () => {
        // 简化实现，使用当前时间
        const title = `New Chapter ${new Date().toLocaleTimeString()}`;
        try {
            const newChapter = await chapterApi.createChapter({
                title,
                projectId: projectId,
            });
            setRootChapters((prev) => [...prev, newChapter]);
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Unknown error");
            }
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error}</div>;
    if (!project) return <div>Project not found</div>;

    return (
        <div>
            <button onClick={() => navigate(-1)}>← Back</button> {/* 返回按钮 */}
            {error && <div style={{ color: "red" }}>Error: {error}</div>}
            {editing ? (
                /* 编辑模式 */
                <div>
                    <div>
                        <label>Title: </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            disabled={saving}
                            placeholder="Enter project title"
                        />
                    </div>
                    <div>
                        <label>Content: </label>
                        <textarea
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            disabled={saving}
                            rows={10}
                            cols={50}
                            placeholder="Enter content here"
                        />
                    </div>
                    <button onClick={handleSave} disabled={saving}>
                        {saving ? "Saving..." : "Save"}
                    </button>
                    <button onClick={() => setEditing(false)} disabled={saving}>
                        Cancel
                    </button>
                </div>
            ) : (
                /* 查看模式 */
                <div>
                    <h2>{project.title}</h2>
                    <button onClick={() => setEditing(true)}>Edit</button>
                    <div>
                        <h3>Content:</h3>
                        <p>{project.content || "No content yet."}</p>
                    </div>
                </div>
            )}
            <div>
                <h3>Chapters</h3>
                <button
                    onClick={append}
                >
                    + Add Root Chapter
                </button>
                {rootChapters.map((chapter) => (
                    <ChapterNode
                        key={chapter.id}
                        chapter={chapter}
                        depth={0} // 根章节深度为0
                        projectId={Number(id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default ProjectDetail;
