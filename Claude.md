# 项目开发规范

## 核心原则：每次代码变更必须走完整流程

**任何代码修改**（无论大小）都必须按以下顺序执行，不得跳过。

---

## 变更流程

### Step 1 — Research Agent（分析阶段）

在修改任何代码前，以 subagent 方式启动 Research Agent：

```
Agent(subagent_type="Explore", prompt="
分析以下变更请求，输出：
1. 涉及的文件列表（含行号范围）
2. 潜在影响范围（组件依赖、数据流）
3. 推荐的修改方案（含备选方案及取舍）
4. 风险点

变更请求：{用户需求}
项目：React + TypeScript + Tailwind，入口 src/App.tsx
")
```

### Step 2 — 确认修改方案（必须暂停等待用户确认）

Research Agent 完成后，**必须**向用户展示：

- 将修改哪些文件
- 具体改动内容摘要
- 预期效果

**等待用户明确回复"确认"或"同意"后，才能进入 Step 3。**
不得在用户确认前自动继续。

### Step 3 — React Agent（执行阶段）

用户确认后，以 subagent 方式启动 React Agent 执行代码修改：

```
Agent(subagent_type="general-purpose", prompt="
执行以下已确认的修改方案：
{Research Agent 输出的方案}

要求：
- 只修改方案中列出的文件
- 不引入方案外的改动
- 保持现有代码风格（TypeScript strict，Tailwind 类名）
")
```

### Step 4 — QA Agent（验证阶段）

React Agent 完成后，以 subagent 方式启动 QA Agent：

```
Agent(subagent_type="general-purpose", prompt="
验证以下修改是否正确：
{React Agent 的修改内容}

执行：
1. 运行 npm run lint（tsc --noEmit）
2. 检查修改文件的 TypeScript 类型是否正确
3. 确认没有引入方案外的改动
4. 输出：通过 / 失败（附失败原因）
")
```

QA Agent 报告失败时，**必须修复后重新走 Step 3 → Step 4**，不得跳过。

---

## 禁止行为

- 未经 Research Agent 分析直接修改代码
- 未等用户确认直接进入 React Agent
- QA 失败后直接报告"完成"

---

## 快速参考

```
用户提需求
  → Research Agent 分析
  → 展示方案，等待确认
  → [用户确认]
  → React Agent 执行
  → QA Agent 验证
  → 报告结果
```
