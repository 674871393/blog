# DECODER | 数字花园项目说明文档

本项目是一个基于 **Next.js 15+** 实现的极简主义数字花园，设计风格深度致敬 Anthony Fu (antfu.me)。它融合了高性能、交互式的生成艺术与极致的排版美学。

---

## 📂 项目结构说明

```text
/
├── app/                  # Next.js App Router 核心路由
│   ├── archive/         # 归档页面，展示所有文章
│   ├── blog/            # 文章内容路由
│   │   └── [slug]/      # 动态文章页，支持 MDX 渲染
│   ├── projects/        # 项目展示页面
│   ├── globals.css      # 全局样式，包含设计系统与代码高亮配置
│   └── layout.tsx       # 全局根布局，包含导航、页脚与背景装饰
├── components/           # 高复用 React 组件
│   ├── ArchiveClient.tsx # 归档页客户端交互（带标签筛选）
│   ├── CommandMenu.tsx   # ⌘K 全局搜索与命令菜单（基于 Radix & cmdk）
│   ├── OrchidGrow.tsx    # 背景兰花生成艺术（Canvas 递归算法）
│   ├── ReadingProgress.ts# 阅读进度条
│   ├── TOC.tsx           # 文章目录（自动提取标题）
│   └── ThemeToggle.tsx   # 深色模式切换
├── content/              # 静态内容管理
│   ├── posts/           # MDX 文章库
│   └── projects.json    # 项目数据映射
├── lib/                  # 工具函数库
│   └── posts.ts         # 文件系统读取、MDX 处理与阅读时间计算
└── public/               # 静态资源（favicon, rss.xml 等）
```

---

## ✨ 核心功能实现逻辑

### 1. 🌿 背景生成艺术 (OrchidGrow)
*   **实现方式**：利用 HTML5 Canvas API 和 React `useEffect` 钩子。
*   **算法原理**：采用**异步递归分枝算法**。
    *   从右侧和底部随机起点出发，每一帧生长一小段枝条。
    *   通过递归调用并伴随一定的分枝概率（Branching Probability）来模拟自然生长。
    *   使用 `requestAnimationFrame` 将生长过程分摊到多帧，确保不阻塞主线程且视觉上流畅。
    *   **美化**：加入了“重力感”参数，使枝条在生长过程中呈现自然的下垂弧度。

### 2. 💻 代码高亮 (Shiki & rehype-pretty-code)
*   **实现方式**：在 `MDXRemote` 的渲染过程中集成 `rehype-pretty-code` 插件。
*   **双主题支持**：
    *   配置中注入 `github-light` 和 `github-dark` 两个主题。
    *   通过 `globals.css` 中的 CSS 变量联动 HTML 的 `.dark` 类名，实现无缝的主题切换，无需重新渲染页面。

### 3. 🔍 极速全局搜索 (Command Menu)
*   **实现方式**：结合 `cmdk` 与原生 `@radix-ui/react-dialog`。
*   **功能点**：支持快捷键 `Meta+K` 快速唤起，提供文章内容索引、主题一键切换、页面快速跳转。
*   **无障碍**：通过显式配置 `DialogTitle` 和 `DialogDescription` 满足 Radix 的严苛 A11y 标准。

### 4. 📐 极简美学布局
*   **容器对齐**：通过在全局 `layout.tsx` 中定义 `max-w-2xl` 的统一主容器，彻底解决了页面切换时的“布局跳变”问题。
*   **排版系统**：选用 **Inter** 提升 UI 可读性，**JetBrains Mono** 增强代码块的技术质感。

---

## 🛠️ 技术栈
- **框架**: Next.js 15 (App Router)
- **样式**: Tailwind CSS 4 (极简配置)
- **动效**: Framer Motion (平滑入场动画)
- **字体**: Next Font (Inter, JetBrains Mono)
- **渲染**: Next MDX Remote
- **持久化**: next-themes
