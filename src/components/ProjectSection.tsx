import React, { useState, useRef } from "react";
import { motion } from "motion/react";
import { projects } from "../data";
import { Dialog } from "./ui/dialog";
import { ChevronRight, GanttChartSquare, Info, Workflow, CheckCircle2, X, Play, ChevronLeft } from "lucide-react";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[\[.*?\]\])/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[\[(.+?)\|(.+?)\]\]$/);
        if (!m) return <span key={i}>{part}</span>;
        return (
          <span key={i} className="relative group inline-block">
            <span className="cursor-help bg-indigo-100 text-indigo-700 font-semibold px-1.5 py-0.5 rounded text-sm border border-indigo-200">
              {m[1]}
            </span>
            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 bg-slate-800 text-white text-xs rounded-lg px-3 py-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50 shadow-xl">
              {m[2]}
              <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-800" />
            </span>
          </span>
        );
      })}
    </>
  );
}

export function ProjectSection() {
  return (
    <>
      {projects.map((project, idx) => (
        <ProjectPage key={project.id} project={project} index={idx} />
      ))}
    </>
  );
}

const ProjectPage: React.FC<{ project: typeof projects[0], index: number }> = ({ project, index }) => {
  const [flowOpen, setFlowOpen] = useState(false);
  const [detailOpen, setDetailOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [videoIdx, setVideoIdx] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const videos = (project as any).demoVideos as string[] | undefined;

  React.useEffect(() => {
    document.body.style.overflow = (flowOpen || detailOpen || videoOpen) ? 'hidden' : '';
  }, [flowOpen, detailOpen, videoOpen]);
  
  const isEven = index % 2 === 0;

  return (
    <section id={`project-${project.id}`} className={`h-[100dvh] overflow-hidden snap-start py-12 md:py-16 flex flex-col justify-center ${isEven ? 'bg-white' : 'bg-slate-50'}`}>
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-100px" }}
           transition={{ duration: 0.5 }}
           className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <span className="text-indigo-600 font-bold text-sm tracking-wider uppercase bg-indigo-50 px-3 py-1 rounded-full">Project 0{index + 1}</span>
            <span className="text-slate-400 text-sm font-semibold tracking-wider uppercase">{project.time}</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 border-l-4 border-indigo-600 pl-4">{project.name}</h2>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-4xl border-l-2 border-indigo-200 pl-4 bg-slate-50 p-4 rounded-lg">
            {project.intro}
          </p>
        </motion.div>

        <div className={`grid grid-cols-1 gap-8 mt-8 bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden p-8 md:p-10 ${project.id === 'ai-courseware' ? 'lg:grid-cols-2' : 'lg:grid-cols-3'}`}>
          
          {/* 左侧：职责 */}
          <motion.div
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.2 }}
             className={`space-y-6 ${project.id !== 'ai-courseware' ? 'lg:col-span-2' : ''}`}
          >
            <h3 className="text-base font-bold text-indigo-600 uppercase tracking-wider mb-6 flex items-center gap-2">
              <GanttChartSquare className="w-5 h-5"/> 个人职责
            </h3>
            <ul className="space-y-3 text-base text-slate-700 bg-slate-50 p-4 rounded-lg border-l-2 border-indigo-200">
              {project.responsibilities.map((resp, i) => {
                const idx = resp.indexOf("：");
                const [titleRaw, desc] = idx === -1 ? [resp, ""] : [resp.slice(0, idx), resp.slice(idx + 1)];
                const tagParts = titleRaw.split('#');
                const title = tagParts[0];
                const tags = tagParts.slice(1);
                return (
                  <li key={i} className="flex gap-3">
                    <ChevronRight className="shrink-0 w-4 h-4 text-indigo-500 mt-0.5" />
                    <div>
                      <strong className="text-slate-900 mb-1 font-bold flex flex-wrap items-center gap-2">
                        {title}：
                        {tags.map((tag, ti) => (
                          <span key={ti} className="text-xs font-semibold bg-indigo-50 text-indigo-600 border border-indigo-200 px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </strong>
                      <span className="text-slate-600 leading-relaxed italic"><RichText text={desc} /></span>
                    </div>
                  </li>
                );
              })}
            </ul>
          </motion.div>

          {/* 右侧：成就与操作 */}
          <motion.div
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5, delay: 0.3 }}
             className="flex flex-col gap-6"
          >
            <div className="flex-1 space-y-3">
              <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4"/> 项目成就
              </h3>
              <ul className="space-y-2 text-sm text-slate-700 bg-slate-50 p-4 rounded-lg border-l-2 border-indigo-200">
                {project.achievements.map((ach, i) => (
                  <li key={i} className="flex gap-2 text-slate-800 leading-snug font-medium">
                     <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-500 mt-1.5"></span>
                     {ach}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-slate-100">
               {!(project as any).moreLink && (
                 <button
                    onClick={() => setFlowOpen(true)}
                    className="flex-1 py-4 bg-slate-100 text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
                 >
                   <Workflow className="w-5 h-5" /> 查看项目流程图
                 </button>
               )}
               <button
                  onClick={() => setDetailOpen(true)}
                  className="flex-1 py-4 border-2 border-indigo-600 text-indigo-600 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors"
               >
                 <Info className="w-5 h-5" /> 展开详细介绍
               </button>
               {videos && videos.length > 0 && (
                 <button
                   onClick={() => { setVideoIdx(0); setVideoOpen(true); }}
                   className="flex-1 py-4 bg-indigo-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors"
                 >
                   <Play className="w-5 h-5" /> 成果展示
                 </button>
               )}
               {(project as any).moreLink && (
                 <a
                   href={(project as any).moreLink}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="flex-1 py-4 bg-slate-100 text-slate-900 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-200 transition-colors"
                 >
                   更多 <ChevronRight className="w-5 h-5" />
                 </a>
               )}
            </div>
          </motion.div>

        </div>
      </div>

      {/* 弹窗：业务流程图 */}
      {flowOpen && (
        <div data-modal className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center" onClick={() => setFlowOpen(false)}>
          <div className="relative bg-white rounded-2xl shadow-2xl p-6" style={{ maxWidth: '90vw', maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setFlowOpen(false)} className="absolute right-3 top-3 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center z-10">
              <X className="w-4 h-4 text-slate-600" />
            </button>
            <img
              src={project.flowchartImage}
              alt={`${project.name} 流程图`}
              style={{ maxWidth: 'calc(90vw - 3rem)', maxHeight: 'calc(90vh - 3rem)', objectFit: 'contain', display: 'block' }}
            />
          </div>
        </div>
      )}

      {/* 弹窗：成果展示视频 */}
      {videoOpen && videos && (
        <div data-modal className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center" onClick={() => setVideoOpen(false)}>
          <div className="relative bg-black rounded-2xl shadow-2xl overflow-hidden" style={{ maxWidth: '90vw', maxHeight: '90vh' }} onClick={e => e.stopPropagation()}>
            <button onClick={() => setVideoOpen(false)} className="absolute right-3 top-3 w-8 h-8 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center z-10">
              <X className="w-4 h-4 text-white" />
            </button>
            {videos.length > 1 && (
              <>
                <button
                  onClick={() => { setVideoIdx(i => (i - 1 + videos.length) % videos.length); videoRef.current?.load(); }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center z-10"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={() => { setVideoIdx(i => (i + 1) % videos.length); videoRef.current?.load(); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center z-10"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </>
            )}
            <video
              ref={videoRef}
              key={videos[videoIdx]}
              controls
              autoPlay
              style={{ maxWidth: 'calc(90vw)', maxHeight: 'calc(90vh)', display: 'block' }}
            >
              <source src={videos[videoIdx]} />
            </video>
            {videos.length > 1 && (
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
                {videos.map((_, i) => (
                  <span key={i} className={`w-2 h-2 rounded-full ${i === videoIdx ? 'bg-white' : 'bg-white/40'}`} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* 弹窗：项目详情 */}
      {detailOpen && (
        <div data-modal className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center" onClick={() => setDetailOpen(false)}>
          <div className="relative bg-white rounded-2xl shadow-2xl w-[90vw] max-w-4xl max-h-[85vh] flex flex-col" onClick={e => e.stopPropagation()}>
            {/* Header */}
            <div className="flex items-center gap-3 px-8 py-5 border-b border-slate-100 shrink-0">
              <Info className="text-indigo-600 w-5 h-5 shrink-0" />
              <h2 className="text-xl font-black text-slate-900">项目详细介绍 - {project.name}</h2>
              <button onClick={() => setDetailOpen(false)} className="ml-auto w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center">
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>
            {/* Scrollable content */}
            <div className="overflow-y-auto px-8 py-6 space-y-5">
              {project.details.split('\n\n').map((block, i) => {
                if (block.startsWith('【') && block.includes('】')) {
                  const titleEnd = block.indexOf('】');
                  const title = block.slice(1, titleEnd);
                  const body = block.slice(titleEnd + 1).trim();
                  const lines = body.split('\n').filter(Boolean);
                  return (
                    <div key={i}>
                      <h3 className="text-sm font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-2 mb-3">
                        <span className="w-1 h-4 bg-indigo-600 rounded-full inline-block"></span>
                        {title}
                      </h3>
                      <div className="bg-slate-50 rounded-xl border-l-2 border-indigo-200 p-5 space-y-2">
                        {lines.map((line, j) => {
                          if (line.startsWith('·')) {
                            const [label, ...rest] = line.slice(1).split('：');
                            return (
                              <div key={j} className="flex gap-2 text-sm text-slate-700">
                                <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2"></span>
                                <span><strong className="text-slate-900">{label}：</strong>{rest.join('：')}</span>
                              </div>
                            );
                          }
                          return <p key={j} className="text-sm text-slate-700 leading-relaxed">{line}</p>;
                        })}
                      </div>
                    </div>
                  );
                }
                return (
                  <p key={i} className="text-base text-slate-600 leading-relaxed font-medium border-l-4 border-indigo-100 pl-4">
                    {block}
                  </p>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
