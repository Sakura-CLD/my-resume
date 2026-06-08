# AI 课件项目规范

## 子流程页面规范

**触发条件：** 主页面 `project-showcase.html` 流程图中的高亮节点（`.bp-node.hi`）被点击时，通过 `window.open` 在新标签页打开对应子流程页面。

**文件组织：**
```
ai课件/
├── project-showcase.html        # 主页面
└── pages/
    └── <流程节点名>/
        ├── index.html           # 子流程页面
        └── video.mov            # 演示视频（可选）
```
每个子流程独立一个文件夹，便于单独管理。

---

## 页面结构（两屏）

### 第一屏：Hero 页

**布局：** `height: 100vh`，严格一屏不超出，左右两列 `grid-template-columns: 1fr 3fr`。

- **左列（1/4）：** 文字区，从上到下依次为：
  - `.hero-tag`：标签胶囊，格式 `模块名 · 功能名`，带绿色呼吸动点
  - `h1`：标题，关键词用 `<em>` 高亮为 `#6366f1`
  - `.hero-desc`：简介文字，说明该流程解决什么问题
  - `.hero-chips`：关键词标签组，重要标签用 `.chip.hi`（紫色）

- **右列（3/4）：** 视频区
  - `.video-wrap`：16:9 比例容器（`padding-top: 56.25%`）
  - 视频文件命名 `video.mov`，使用 `<video controls>`
  - 无视频时展示占位框（`.video-placeholder`）

**背景：** `#f5f6fa` 浅灰白 + 淡紫色网格（`rgba(99,102,241,.05)`，32px）

### 第二屏：流程图页

**背景：** `#f7f9fc` + 淡紫色网格（24px），`padding: 100px 80px`

**Header 区：**
- `.sec-label`：ALL CAPS 小标签，`color: #6366f1`
- `.sec-title`：主标题 36px 800
- `.sec-sub`：说明文字，概括模块数量和核心机制

**流程图画布：** 横向滚动（`.bp-scroll` + `.bp-canvas`），`min-width: max-content`，`padding: 20px 80px`

---

## 视觉风格

**色彩系统（Blueprint Light）：**
- 背景：`#f5f6fa` / `#f7f9fc`
- 主色：`#6366f1`（indigo）
- 紫色节点：`#8b5cf6` + `linear-gradient(135deg,#faf5ff,#f3e8ff)`
- 橙色节点：`#f59e0b` + `linear-gradient(135deg,#fffbeb,#fef3c7)`
- 绿色节点：`#10b981` + `linear-gradient(135deg,#f0fdf4,#dcfce7)`
- 红色节点：`#ef4444` + `linear-gradient(135deg,#fef2f2,#fee2e2)`
- 蓝色节点：`#1d4ed8` + `linear-gradient(135deg,#eff6ff,#dbeafe)`

**字体：** `-apple-system, BlinkMacSystemFont, 'PingFang SC', 'Microsoft YaHei'`

**卡片：** `border-radius: 16px`，`border: 1.5px solid`，`box-shadow: 0 4px 16px rgba(0,0,0,.05)`

**节点：** `border-radius: 8px`，左侧 3px 彩色 border 区分类型，`font-size: 12px font-weight: 600`

**子卡片（分组区域）：** `border: 1px dashed`，`border-radius: 10px`，背景 `rgba(99,102,241,.03)`

---

## 流程图节点规范

每个模块用 `.bp-card` 包裹，包含：
- **模块标题**（`.bp-card-title`）：格式 `模块 N · 模块名`，颜色与模块主色一致
- **英文副标签**：`font-size: 9px`，`letter-spacing: 1.5px`，`color: #94a3b8`，ALL CAPS
- **节点（`.bp-node`）**：主节点 + 可选副说明文字（`font-size: 10px`）
- **串行箭头（`.bp-seq-arrow`）**：`↓` 文字，`color: #94a3b8`
- **并行区（`.bp-parallel-inner`）**：`display: flex; gap: 8px`
- **子卡片（`.bp-subcard`）**：用于分组相关节点（如 REAP 约束、三层门禁）
- **分支容器（`.bp-fork`）**：`display: flex; flex-direction: column; gap: 8px`

节点颜色对应语义：
- 紫色 → IP/策略/配置类
- 橙色 → 判断/警告类
- 蓝色 → 路由/分流类
- 绿色 → 生产/输出/完成类
- 红色 → 质检/门禁类

---

## 动效

- Hero tag 绿点：`animation: pulse 2s infinite`（opacity 呼吸）
- 其他动效目前保持静态，后续如需可在 `.is-visible` 类触发时加入 `fadeUp` / `slideInRight`

---

## 主页面接入方式

在 `project-showcase.html` 的节点点击处理中：

```js
if (n.dataset.modal === '节点名称') {
  window.open('pages/节点文件夹/index.html', '_blank');
} else {
  openModal(n.dataset.modal);
}
```

当前已接入：
- `风格化讲稿生成` → `pages/styled-script/index.html`
- `表演方案匹配` → `pages/granular-split/index.html`

## 编辑功能规范

所有页面（主页面 + 子页面）的编辑数据统一存在 `localStorage` 的 `bp-edits` key 下。
key 格式：`editId` 属性，由节点原始文本生成（base64 前 20 字符）。
子页面加载时从同一个 `bp-edits` 读取，保存时写回同一个 key，确保数据唯一。

**约束：** 在实现或修改流程图时，不得修改节点文字，除非用户明确要求。
