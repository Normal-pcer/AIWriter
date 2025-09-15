export interface Project {
    id: number;
    title: string;
    content: string;
}

export interface Chapter {
    id: number;
    title: string;
    content: string;
    projectId: number;
    parentId: number | null; // null 表示根节点
    orderIndex: number;
    children?: Chapter[]; // 按需加载
}
