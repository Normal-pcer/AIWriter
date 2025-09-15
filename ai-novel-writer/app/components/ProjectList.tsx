'use client';

import React, { useState, useEffect } from "react";
import type { Project } from "../types";
import * as projectApi from "../services/projectApi";
import { Link } from "react-router-dom";

const ProjectList: React.FC = () => {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    // 组件加载时获取项目列表
    useEffect(() => {
        const fetchProjects = async () => {
            try {
                setLoading(true);
                const data = await projectApi.getProjects();
                setProjects(data);
            } catch (err) {
                if (err instanceof Error) {
                    setError(err.message);
                } else {
                    setError("Unknown error");
                }
            } finally {
                setLoading(false);
            }
        };
        fetchProjects();
    }, []);

    if (loading) return <div>Loading projects...</div>;
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <h2>Your Projects</h2>
            {projects.length === 0 ? (
                <p>No projects yet. Create your first one!</p>
            ) : (
                <ul>
                    {projects.map((project) => (
                        <li key={project.id}>
                            <Link to={`/project/${project.id}`}>
                                <h3>{project.title}</h3>
                            </Link>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default ProjectList;
