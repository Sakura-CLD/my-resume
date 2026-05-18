import { motion } from "motion/react";
import { useState } from "react";

export function MethodologySection() {
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const steps = [
    {
      id: "01",
      title: "产品洞察",
      items: [
        { label: "目标用户分析", desc: "锚定产品的核心目标用户，确定产品真实需求和需要解决的痛点" },
        { label: "干系人分析", desc: "聚焦非目标用户但是核心干系人的需求，考虑功能合理性与利益平衡" },
        { label: "竞品分析", desc: "聚焦直接竞品、间接竞品和生活中相关竞品，思考产品方向和核心竞争力" },
        { label: "业务情境分析", desc: "围绕目标用户和干系人，发散实际业务场景，挖掘隐性需求" },
      ]
    },
    {
      id: "02",
      title: "解决方案制定",
      items: [
        { label: "问题拆解", desc: "整合前置分析结果，对用户核心诉求进行拆解分类，确定优先级" },
        { label: "AI 能力判断", desc: "结合解决方案测试性价比最高的大模型，评估技术可行性与边界" },
        { label: "Agent / Workflow 编排", desc: "快速搭建 Demo 验证想法，设计主调度与子 Agent 的任务分发链路" },
      ]
    },
    {
      id: "03",
      title: "产品闭环",
      items: [
        { label: "人机协同", desc: "关键决策保留人工终审，AI 负责标准化执行，兜底决策风险" },
        { label: "数据反馈", desc: "打通底层数据，监控 AI 输出质量与用户采纳率，量化产品效果" },
        { label: "规则迭代", desc: "收集人工审核反馈，自动回溯偏差原因，持续优化 Prompt 与判别规则" },
      ]
    }
  ];

  return (
    <section id="methodology" className="h-[100dvh] overflow-hidden snap-start py-12 md:py-16 bg-slate-50 flex items-center relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
          
          {/* Left Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:w-2/5 text-left"
          >
            <div className="text-slate-400 text-sm tracking-widest font-mono uppercase mb-4">Method</div>
            <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-slate-900 mb-6 leading-[1.2] tracking-tight">
              我的AI产品方法论
            </h2>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed font-medium">
              先理解目标用户、干系人、竞品与业务情境，再判断哪些问题适合交给 AI，最后用人机闭环和数据迭代把能力真正跑起来。
            </p>
          </motion.div>

          {/* Right Cards */}
          <div className="lg:w-3/5 flex flex-col gap-4 w-full">
            {steps.map((step, idx) => (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className="bg-white rounded-[1.5rem] p-6 md:p-8 shadow-xl border border-slate-100 flex flex-col sm:flex-row gap-6 items-start hover:border-indigo-100 hover:shadow-2xl transition-all"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full bg-indigo-50/80 text-indigo-500 flex items-center justify-center font-black text-xl shrink-0">
                  {step.id}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">{step.title}</h3>
                  <ul className="flex flex-wrap gap-x-8 gap-y-3">
                    {step.items.map((item, i) => (
                      <li
                        key={i}
                        className="relative flex items-center gap-2 text-slate-500 font-medium text-base cursor-default"
                        onMouseEnter={() => setHoveredItem(`${step.id}-${i}`)}
                        onMouseLeave={() => setHoveredItem(null)}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0"></span>
                        <span className={hoveredItem === `${step.id}-${i}` ? 'text-indigo-600 font-semibold' : ''}>{item.label}</span>
                        {hoveredItem === `${step.id}-${i}` && (
                          <div className="absolute left-0 top-full mt-2 z-20 w-72 bg-slate-900 text-white text-xs rounded-xl px-4 py-3 shadow-xl leading-relaxed pointer-events-none">
                            {item.desc}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
