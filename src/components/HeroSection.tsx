import { motion } from "motion/react";
import { personalInfo } from "../data";
import { Mail, Phone, MapPin } from "lucide-react";

export function HeroSection() {
  return (
    <section id="home" className="h-[100dvh] overflow-hidden snap-start bg-slate-50 flex flex-col relative">
      
      {/* Contact Info Banner */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 px-8 hidden md:flex justify-between items-center bg-white/80 backdrop-blur-md border border-slate-200 shadow-lg rounded-2xl" style={{ width: '1871px', height: '90px' }}>
         <div className="flex items-center gap-4">
           <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-xl uppercase tracking-wider">{personalInfo.name[0]}</div>
           <div>
             <h1 className="text-xl font-bold tracking-tight text-slate-900">{personalInfo.name}</h1>
             <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">{personalInfo.role}</p>
           </div>
         </div>
         <div className="flex items-center gap-8 text-sm">
           <div className="text-right flex items-center gap-2">
              <Phone className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">联系电话</div>
                 <div className="font-bold text-slate-700">{personalInfo.phone}</div>
              </div>
           </div>
           <div className="h-8 w-px bg-slate-200"></div>
           <div className="text-right flex items-center gap-2">
              <Mail className="w-5 h-5 text-indigo-400" />
              <div className="text-left">
                 <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">电子邮箱</div>
                 <div className="font-bold text-slate-700">{personalInfo.email}</div>
              </div>
           </div>
         </div>
      </div>

      {/* Main Hero grid */}
      <div className="flex-1 container mx-auto px-6 pt-32 pb-16 md:pt-40 flex items-center justify-center relative z-10 w-full max-w-7xl">
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center w-full">
            
            {/* Left text */}
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.5 }}
               className="flex flex-col items-start text-left"
            >
               <h2 className="text-4xl md:text-5xl lg:text-7xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
                  基于大模型<br className="hidden md:block"/>重塑业务流程
               </h2>
               <div className="text-lg md:text-xl text-slate-600 font-medium mb-8 leading-relaxed border-l-4 border-indigo-600 pl-4 bg-white/50 py-3 pr-4 rounded-r-xl shadow-sm">
                  <p>
                    <span className="font-bold text-indigo-600">{personalInfo.experience}</span>、驱动产品从 0 到 1 的 
                  </p>
                  <p className="font-black text-slate-800 text-2xl mt-1">AI 产品经理</p>
               </div>

               <div className="flex flex-wrap gap-2 md:gap-3">
                  {personalInfo.tags.map((tag, idx) => (
                     <span 
                        key={idx} 
                        className="px-4 py-2 bg-indigo-50 text-indigo-700 shadow-sm rounded-lg text-xs md:text-sm font-bold border border-indigo-100"
                     >
                        {tag}
                     </span>
                  ))}
               </div>

               {/* Mobile Contact Button (Visible only on small screens) */}
               <div className="mt-12 flex md:hidden flex-col gap-4 w-full">
                 <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                   <Phone className="w-5 h-5 text-indigo-600" />
                   <span className="font-medium text-slate-700">{personalInfo.phone}</span>
                 </div>
                 <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-200 flex items-center gap-4">
                   <Mail className="w-5 h-5 text-indigo-600" />
                   <span className="font-medium text-slate-700">{personalInfo.email}</span>
                 </div>
               </div>
            </motion.div>

            {/* Right Image */}
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ duration: 0.5, delay: 0.2 }}
               className="relative justify-center lg:justify-end mt-12 lg:mt-0 flex w-full h-full"
            >
               {/* User's PNG picture goes here */}
               <img 
                  src={personalInfo.heroImage || personalInfo.avatar} 
                  className="w-full max-w-md lg:max-w-lg h-auto object-contain z-10 drop-shadow-2xl" 
                  alt="Profile" 
               />
               
               {/* Decorative background shape */}
               <div className="absolute -z-0 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-[28rem] md:h-[32rem] bg-indigo-100 rounded-full blur-[100px] hidden sm:block opacity-60"></div>
            </motion.div>
         </div>
      </div>
    </section>
  );
}
