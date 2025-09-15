'use client';

import React, { useState } from "react";
import * as chapterApi from "../services/chapterApi";
import * as projectApi from "../services/projectApi";

interface Props {
    onProjectCreated: () => void; // 一个回调函数，当项目创建成功后，通知父组件刷新列表
}

const CreateProjectForm: React.FC<Props> = ({ onProjectCreated }) => {
    const [title, setTitle] = useState<string>("");
    const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        try {
            await projectApi.createProject(title);
            setTitle(""); // 清空表单
            onProjectCreated(); // 通知父组件
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Unknown error");
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Create New Project</h3>
            {error && <div style={{ color: "red" }}>Error: {error}</div>}
            <div>
                <label htmlFor="title">Project Title: </label>
                <input
                    type="text"
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    disabled={isSubmitting}
                    required
                />
            </div>
            <button type="submit" disabled={isSubmitting || !title.trim()}>
                {isSubmitting ? "Creating..." : "Create Project"}
            </button>
        </form>
    );
};

export default CreateProjectForm;
