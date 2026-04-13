## 1. 架构设计
```mermaid
graph TD
    A["纯前端应用 (React 18 + Vite)"] --> B["UI 层 (Tailwind CSS)"]
    A --> C["逻辑控制层 (题目生成算法/难度控制)"]
    C --> D["排版引擎 (A4分页算法/DOM动态分割)"]
    A --> E["数据存储 (localStorage)"]
    D --> F["打印与导出服务 (原生Print/html2pdf/html-to-image)"]
```

## 2. 技术描述
- 前端框架: React@18 + Vite
- 样式方案: Tailwind CSS + SCSS (用于复杂的A4固定尺寸及打印媒体查询)
- 字体图标: Lucide React
- PDF导出: html2pdf.js
- 图片导出: html-to-image
- 数据持久化: 浏览器原生 localStorage
- 状态管理: Zustand (用于管理跨组件的全局配置与生成题目状态)
- 打印适配: 使用 `@media print` 配合固定宽高进行页面控制。

## 3. 路由定义
作为纯前端单页应用(SPA)，由于无需复杂的页面跳转，将采用单一页面布局。
| 路由 | 用途 |
|------|------|
| / | 首页工作台，左侧配置侧边栏，右侧A4多页预览区。 |

## 4. 核心数据结构与存储定义
```typescript
interface AppConfig {
    grade: number; // 当前选中年级(1-6)
    topics: string[]; // 选中的题型列表
    count: number; // 题目数量(10-100)
    difficulty: 'basic' | 'improve' | 'extend'; // 难度
    layout: 'horizontal' | 'vertical'; // 排版格式
    spacing: number; // 每题空行间距(可拖动调节)
    showNumber: boolean; // 是否显示题号
    showAnswerSpace: boolean; // 是否预留答题区
    answerMode: 'separate' | 'attached'; // 答案模式(分开/附带)
}

interface MathProblem {
    id: string; // 题目唯一标识(去重依据)
    expression: string; // 题干文本(如: "24 + 15 = ")
    answer: string; // 答案
    type: string; // 题型标识
}

interface HistoryRecord {
    id: string;
    date: string; // 生成日期 YYYY-MM-DD HH:mm:ss
    grade: number;
    count: number;
    config: AppConfig; // 当时生成的配置
    problems: MathProblem[]; // 题目数据
}
```

## 5. 本地存储(LocalStorage)
- `math_gen_config`: 自动记录最近一次操作的完整 `AppConfig`。
- `math_gen_history`: 队列结构(长度限制10条)，每次成功生成题目后触发保存。

## 6. 排版引擎逻辑
1. 预设标准A4纸容器 (210mm x 297mm)。
2. 获取每道题目渲染后的实际高度。
3. 利用高度累加计算，当累加高度超出单张A4的可用区域(减去上下边距与标题)时，自动截断，并创建新的A4页面容器。
4. 提供基于CSS Column的分栏方案(竖版2-3列，横版3-4列)。
