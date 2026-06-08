/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HeroSection } from './components/HeroSection';
import { AdvantagesSection } from './components/AdvantagesSection';
import { ProjectSection } from './components/ProjectSection';
import { MethodologySection } from './components/MethodologySection';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Home, Star, BookOpen, Layers, Target, Compass } from 'lucide-react';
import { projects } from './data';

function Navbar({ currentPage }: { currentPage: number }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: '首页', href: '#home', icon: Home },
    { name: '个人优势', href: '#advantages', icon: Star },
    { name: 'AI 课件', href: `#project-${projects[0].id}`, icon: BookOpen },
    { name: 'AI CEO', href: `#project-${projects[1].id}`, icon: Layers },
    { name: 'AI 项目统筹', href: `#project-${projects[2].id}`, icon: Target },
    { name: 'AI 方法论', href: '#methodology', icon: Compass },
  ];

  return (
    <>
      <nav className="fixed left-6 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-4">
        <div className="bg-white/40 backdrop-blur-xl border border-white/60 p-4 rounded-full shadow-[0_8px_32px_rgba(31,38,135,0.1)] flex flex-col gap-4">
          {navLinks.map((link, idx) => {
            const Icon = link.icon;
            const active = currentPage === idx;
            return (
              <a
                key={link.name}
                href={link.href}
                className={`w-12 h-12 rounded-full font-bold flex items-center justify-center transition-all shadow-sm group relative
                  ${active ? 'bg-indigo-600 text-white shadow-indigo-200 shadow-lg' : 'text-slate-500 hover:text-indigo-600 hover:bg-white'}`}
              >
                <Icon className="w-5 h-5" />
                <span className="absolute left-full ml-4 px-3 py-1.5 bg-slate-800 text-white text-xs font-bold rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none shadow-lg">
                  {link.name}
                </span>
              </a>
            );
          })}
        </div>
      </nav>

      {/* Mobile Header & Nav */}
      <header className="md:hidden fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md shadow-sm py-4 px-6 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-xl font-bold tracking-tight text-slate-900 transition-colors">
            Cao LiDan<span className="text-indigo-600">.AI</span>
          </a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="text-slate-900" /> : <Menu className="text-slate-900" />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[69px] z-40 bg-white shadow-2xl overflow-hidden w-full border-b border-slate-100"
          >
            <div className="flex flex-col py-2">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-6 py-4 text-slate-800 font-medium border-b border-slate-50 active:bg-slate-50 flex items-center gap-3"
                >
                  <link.icon className="w-5 h-5 text-indigo-500" />
                  {link.name}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const pageRef = React.useRef(0);
  const isScrolling = React.useRef(false);
  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(1);

  React.useEffect(() => {
    const BASE_HEIGHT = 900;
    const updateZoom = () => setZoom(Math.min(1, window.innerHeight / BASE_HEIGHT));
    updateZoom();
    window.addEventListener('resize', updateZoom);
    return () => window.removeEventListener('resize', updateZoom);
  }, []);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const getPageCount = () => Math.round(el.scrollHeight / el.clientHeight);

    const onWheel = (e: WheelEvent) => {
      if ((e.target as Element).closest('[data-modal]')) return;
      e.preventDefault();
      if (isScrolling.current) return;
      if (Math.abs(e.deltaY) < 30) return;

      const total = getPageCount();
      const next = e.deltaY > 0
        ? Math.min(pageRef.current + 1, total - 1)
        : Math.max(pageRef.current - 1, 0);

      if (next === pageRef.current) return;
      pageRef.current = next;
      setCurrentPage(next);
      isScrolling.current = true;
      el.scrollTo({ top: next * el.clientHeight, behavior: 'smooth' });
      setTimeout(() => { isScrolling.current = false; }, 800);
    };

    const onScroll = () => {
      const page = Math.round(el.scrollTop / el.clientHeight);
      pageRef.current = page;
      setCurrentPage(page);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('scroll', onScroll);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div ref={containerRef} className="font-sans text-slate-800 antialiased selection:bg-indigo-200 h-[100dvh] w-full overflow-y-auto overflow-x-hidden scroll-smooth">
      <Navbar currentPage={currentPage} />
      <main className="w-full" style={{ zoom }}>
        <HeroSection />
        <AdvantagesSection />
        <ProjectSection />
        <MethodologySection />
      </main>
      
      <div className="snap-start">
        <footer className="h-4 bg-indigo-600 w-full shrink-0"></footer>
        <div className="bg-slate-900 text-white/50 py-8 text-center text-sm md:pl-28">
          <p>© 2026 曹力丹. Built with AI Studio.</p>
        </div>
      </div>
    </div>
  );
}
