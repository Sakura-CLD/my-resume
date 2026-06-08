import { motion } from "motion/react";
import { advantages, education, workExperience } from "../data";
import { Sparkles, GraduationCap, Briefcase } from "lucide-react";

export function AdvantagesSection() {
  return (
    <section id="advantages" className="h-[100dvh] overflow-hidden snap-start py-12 md:py-16 bg-slate-50 flex items-center">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-900 mb-4 inline-block border-l-4 border-indigo-600 pl-4 py-1 text-left">个人优势与岗位适配</h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* 优势格子 */}
          <div className="col-span-1 lg:col-span-7 space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-slate-900 border-l-4 border-indigo-600 pl-3">
              <Sparkles className="text-indigo-600" /> 核心优势
            </h3>
            {advantages.map((adv, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 hover:shadow-xl hover:border-slate-300 transition-all flex items-start gap-4"
              >
                <div className="shrink-0 w-8 h-8 rounded-full bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <div className="text-base md:text-lg leading-relaxed">
                  {(() => {
                    const sep = adv.indexOf(' — ');
                    if (sep === -1) return <span className="text-slate-600">{adv}</span>;
                    return <>
                      <span className="font-bold text-indigo-700">{adv.slice(0, sep)}</span>
                      <span className="text-slate-500"> — {adv.slice(sep + 3)}</span>
                    </>;
                  })()}
                </div>
              </motion.div>
            ))}
          </div>

          {/* 教育与工作经历 */}
          <div className="col-span-1 lg:col-span-5 flex flex-col gap-12">
            <div>
               <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-slate-900 border-l-4 border-indigo-600 pl-3">
                <Briefcase className="text-indigo-600" /> 工作经历
              </h3>
              <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {workExperience.map((exp, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                  >
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-indigo-100 text-indigo-600 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <Briefcase className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
                      <div className="flex flex-col mb-1">
                        <span className="font-black text-slate-900">{exp.company}</span>
                        <span className="text-base font-bold text-indigo-600 uppercase tracking-wider">{exp.role}</span>
                        <span className="text-sm text-slate-400 mt-1">{exp.time}</span>
                      </div>
                      <p className="text-base text-slate-600 mt-2">{exp.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <div>
               <h3 className="text-xl font-bold flex items-center gap-2 mb-6 text-slate-900 border-l-4 border-indigo-600 pl-3">
                <GraduationCap className="text-indigo-600" /> 教育经历
              </h3>
               <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent">
                {education.map((edu, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (idx * 0.1) }}
                    className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                  >
                     <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-slate-100 text-slate-500 shadow-sm shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                        <GraduationCap className="w-4 h-4" />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-5 rounded-2xl border border-slate-200 shadow-sm hover:shadow-lg transition-shadow">
                      <div className="flex flex-col">
                        <span className="font-black text-slate-900">{edu.school}</span>
                        <span className="text-base text-slate-600">{edu.major}</span>
                        <span className="text-sm text-slate-400 mt-1">{edu.time}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
