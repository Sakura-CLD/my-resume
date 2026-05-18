# AI 项目统筹流程图

```mermaid
flowchart TD
    A[项目负责人提交需求单据] --> B[主调度Agent\n任务接收与拆解]
    B --> C1[背景分析Agent\nResearch→React→QA]
    B --> C2[SWOT分析Agent\nResearch→React→QA]
    B --> C3[重叠性分析Agent\nResearch→React→QA]
    C1 --> D[主调度Agent\n汇总结果生成报告]
    C2 --> D
    C3 --> D
    D --> E[推送给项目负责人审核]
    E --> F{审核通过?}
    F -- 通过 --> G[规则迭代Agent\n回溯偏差 生成规则修改建议]
    G --> H[策划团队评估 更新规则库]
    F -- 需修改 --> I[负责人填写规范化修改意见\n标注页/段/问题/方向]
    I --> J[主调度Agent\n定向分发修改任务]
    J --> C1
    J --> C2
    J --> C3
```
