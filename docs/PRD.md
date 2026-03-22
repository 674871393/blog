# 极简主义数字花园 (PRD) - 2026.1.28
> Inspired by [antfu.me](https://antfu.me), built for high-performance engineering & technical writing.

## 1. 核心理念 (Core Philosophy)
1. **内容为王 (Content First)**：移除所有多余的视觉干扰，文字本身即是设计。
2. **极致性能 (Extreme Performance)**：基于 Next.js 15 + App Router，SSR/SSG 优先。
3. **数字化排版 (Digital Typography)**：严格遵循 4px 基准间距，使用 Geist/JetBrains Mono 字体族。
4. **极客趣味 (Geek Style)**：深度集成 Shiki 代码高亮，支持深色/浅色模式无缝切换。

## 2. 功能矩阵 (Feature Matrix)

### 2.1 博客系统 (The Writing)
*   [x] **按年份聚类**：首页/归档页展示按年份的分组列表，每项包含 `日期 | 标题 | 阅读预计时长 (min)`。
*   [x] **Shiki v2 代码块**：支持多种语言，集成 `shiki/rehype-pretty-code`，适配 `github-dark/light` 主题。
*   [x] **阅读预计时长**：自动计算中英文混排的阅读预计时长。
*   [x] **快速内检索 (⌘K)**：集成极速的搜索指令面板进行模糊匹配。
*   [x] **添加文章内目录**：侧边悬浮 TOC，支持滚动联动。

### 2.2 项目展示 (The Engineering)
*   [x] **分类画廊**：按 `维持 (Maintained)`、`原创 (Original)`、`实验 (Experiment)` 分类。
*   [x] **联动图标**：使用 `lucide-react` 系列图标。

### 2.3 技术底座 (Tech Stack)
*   **框架**: Next.js 15 (React 19)
*   **交互**: Framer Motion (微动效)
*   **样式**: Tailwind CSS (自定义主题系统)
*   **数据**: MDX ( gray-matter / next-mdx-remote )
*   **调试**: `@antfu/ni` 为主 Package Manager 代理

## 3. 设计语言 (Design System)

### 3.1 色彩定义
| 变量 | Light Mode | Dark Mode | 说明 |
| :--- | :--- | :--- | :--- |
| `background` | `#FFFFFF` | `#000000` | 极致的黑白基座 |
| `foreground` | `zinc-950` | `zinc-100` | 高对比度读写体验 |
| `primary` | `teal-600` | `teal-500` | Vitesse 标志性青色 |
| `muted` | `zinc-100` | `zinc-900` | 装饰/背景标识 |

### 3.2 字体排印
- **标题**: `Geist Sans`, `font-bold`, `tracking-tight`, `text-wrap-balance`.
- **正文**: `Geist Sans`, `leading-relaxed`, `text-wrap-pretty`.
- **代码**: `Geist Mono`, `tabular-nums`.

## 4. 路线图 (Roadmap)
1. **[Q1] 核心搭建**: 重构布局、引入高质量字体变量、定义全局配色方案。 (✅ Done)
2. **[Q2] 内容引擎**: 实现 MDX 读取、集成阅读预计时长、添加文章内目录。 (✅ Done)
3. **[Q3] 功能扩展**: 实现项目画廊、增加归档筛选。 (✅ Done)
4. **[Q4] 极客细节**: 添加 ⌘K 搜索面板、Subtle 渐进动效。 (✅ Done)

---
**Status**: 🚀 All milestones completed. Ready for production.

---
## 5. 本地 Skills 审计 checklist
- [x] 所有的日期显示必须使用 `tabular-nums`。
- [ ] 所有的外部链接必须包含小图标引导。
- [ ] 所有的动画效果必须符合 `prefers-reduced-motion`。
- [ ] 移除所有 `transition: all`。
- [x] 所有的标题必须支持 `text-wrap-balance`。
