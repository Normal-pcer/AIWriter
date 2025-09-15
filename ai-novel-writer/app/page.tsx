'use client';

import React, { useState } from "react";
import ProjectList from "./components/ProjectList";
import CreateProjectForm from "./components/CreateProjectForm";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProjectDetail from "./components/ProjectDetail";
import "./App.css";

function App() {
    // 用一个状态来触发项目列表的重新获取
    const [refreshFlag, setRefreshFlag] = useState<number>(0);

    const triggerRefresh = () => {
        setRefreshFlag((prev) => prev + 1);
    };

    return (
        <Router>
            {" "}
            {/* 用 Router 包裹整个应用 */}
            <div className="App">
                <h1>AI Novel Writer</h1>
                <nav>
                    <Link to="/">Home</Link> {/* 一个导航回首页的链接 */}
                </nav>

                <Routes>
                    {" "}
                    {/* 定义路由规则 */}
                    {/* 首页的路由，显示创建表单和项目列表 */}
                    <Route
                        path="/"
                        element={
                            <>
                                <CreateProjectForm onProjectCreated={triggerRefresh} />
                                <ProjectList key={refreshFlag} />
                            </>
                        }
                    />
                    {/* 项目详情页的路由，:id 是一个动态参数 */}
                    <Route path="/project/:id" element={<ProjectDetail />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;
