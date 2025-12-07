# Mobile Proj Demo (Micro-Component Architecture)

## 项目背景
本项目是一个基于微组件架构的移动端经营分析应用 Demo。
目标是展示如何将一个 Vue2 "巨石"应用重构为 "瘦底座 (Host) + 胖卡片 (Remote Components)" 的架构。
本 Demo 使用 Vue 3 + Webpack 5 实现。

## 技术栈
- **Framework**: Vue 3 (Script Setup, Composition API)
- **Bundler**: Webpack 5
- **Router**: Vue Router 4
- **State Management**: Pinia
- **Language**: TypeScript
- **Styling**: Less / CSS

## 功能特性
1. **Mock 权限系统**：启动时加载 `auth.json`，模拟获取用户权限。
2. **配置驱动 UI**：`page-config.json` 定义页面结构（Tabs, Cards）。
3. **动态组件加载**：`CardLoader` 组件根据配置动态加载本地组件（模拟远程加载）。
4. **全局上下文**：支持切换时间（DateRange）和组织（OrgId），并自动透传给所有卡片组件。

## 目录结构
```
src/
├── api/             # 模拟 API
├── components/
│   ├── layout/      # 布局组件 (Header, Tabbar)
│   ├── fake-cards/  # 模拟业务卡片 (TrendChart, etc.)
│   └── CardLoader.vue # 核心：动态卡片加载器
├── mocks/           # Mock 数据 (auth.json, page-config.json)
├── router/          # 路由配置
├── store/           # Pinia 状态 (auth, globalContext)
├── views/           # 页面视图 (Home, Business)
├── App.vue          # 根组件
└── main.ts          # 入口
```

## 快速开始

### 1. 安装依赖
```bash
npm install
```

### 2. 启动开发服务器
```bash
npm run dev
```
访问 `http://localhost:3000`

### 3. 构建生产版本
```bash
npm run build
```

## 使用指南
1. **首页**：展示欢迎信息。
2. **经营页**：
   - 包含 "总览" 和 "财务" 两个 Tab（"历史" Tab 因无权限被隐藏）。
   - "总览" 下展示 "Mock Trend Chart" 和 "KpiStats"。
   - 切换顶部的时间或组织，控制台会打印卡片接收到的新参数日志。

## 调试说明
- 修改 `src/mocks/auth.json` 中的 `permissions` 数组，可以测试菜单和卡片的显示/隐藏逻辑。
- 修改 `src/mocks/page-config.json` 可以调整页面布局配置。
