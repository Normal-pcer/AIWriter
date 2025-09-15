export interface Project {
    id: number;
    title: string;
    content: string;
}

export interface Chapter {
    id: number;
    title: string;
    content: string;
    project_id: number;
    parent_id?: number; // undefined 表示根节点
    order_index: number;
    children?: Chapter[]; // 按需加载
}
