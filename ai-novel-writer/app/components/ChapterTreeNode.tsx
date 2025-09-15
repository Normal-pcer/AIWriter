'use client';

import React, { useState } from "react";
import type { Chapter } from "../types";
import * as chapterApi from "../services/chapterApi";

interface Props {
    chapter: Chapter;
    depth: number;
    projectId: number;
}

// 组件：章节树的一个节点
const ChapterNode: React.FC<Props> = ({ chapter, depth, projectId }) => {
    const [children, setChildren] = useState<Chapter[]>([]);
    const [expanded, setExpanded] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);

    // 展开/折叠
    const toggleExpand = async () => {
        if (expanded) {
            setExpanded(false);
            setChildren([]);
            return;
        }

        setLoading(true);
        try {
            const newChildren = await chapterApi.getChapterChildren(chapter.id);
            setChildren(newChildren);
            setExpanded(true);
        } catch (err) {
            if (err instanceof Error) {
                console.error(err.message);
            } else {
                console.error("Unknown error");
            }
        } finally {
            setLoading(false);
        }
    };

    const append = async () => {
        // 简化实现，使用当前时间
        const title = `New Chapter ${new Date().toLocaleTimeString()}`;
        try {
            const newChapter = await chapterApi.createChapter({
                title,
                projectId: projectId,
                parentId: chapter.id,
            });
            if (expanded) {
                setChildren((prev) => [...prev, newChapter]);
            }
        } catch (err) {
            if (err instanceof Error) {
                console.error(err.message);
            } else {
                console.error("Unknown error");
            }
        }
    };

    return (
        <div style={{ marginLeft: `${depth * 20}px` }}>
            {" "}
            {/* 根据深度缩进 */}
            <div>
                {/* 如果可能有子章节，显示一个展开/折叠按钮 */}
                <button onClick={toggleExpand} disabled={loading}>
                    {loading ? "..." : expanded ? "[-]" : "[+]"}
                </button>
                <span>{chapter.title}</span>
                <button onClick={append}>+ Add Child</button>
                {/* 这里还可以添加编辑、删除等按钮 */}
            </div>
            {/* 递归渲染子节点 */}
            {expanded &&
                children.map((child) => (
                    <ChapterNode
                        key={child.id}
                        chapter={child}
                        depth={depth + 1} // 深度加一
                        projectId={projectId}
                    />
                ))}
        </div>
    );
};

export default ChapterNode;
