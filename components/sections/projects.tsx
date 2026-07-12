'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { projects, ProjectCategory } from "@/lib/project";
import { FaGithub } from 'react-icons/fa';
import { ArrowUpRight, Sparkles, Pin, Layers } from 'lucide-react';

export const ProjectSection = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const categories: ProjectCategory[] = ['All', 'Mobile', 'Web', 'IoT', 'AI'];

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' ? true : project.category === activeCategory
  );

  // First project is featured/pinned
  const featuredProject = filteredProjects[0];
  const restProjects = filteredProjects.slice(1);

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 md:mt-5"
      >
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
            <div className="flex-1 max-w-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 border-4 border-black dark:border-white bg-[#ff60b6] shadow-neo text-black">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h1 className="text-3xl font-black uppercase tracking-tighter text-black dark:text-white">Projects</h1>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 border-2 border-black dark:border-white bg-[#ffdd00] text-sm font-black uppercase tracking-tighter text-black">
                    <Layers size={14} />
                    {projects.length} Projects
                  </div>
                </div>
                <p className="text-black/70 dark:text-white/70 font-bold max-w-xl">
                  A curated collection of projects I&apos;ve built — from government-scale systems to cross-platform mobile apps.
                </p>
            </div>
            {/* Graphic right side */}
            <div className="hidden lg:flex w-full lg:w-[350px] relative justify-end">
                <motion.div 
                    animate={{ rotate: [0, 5, 0], y: [0, -8, 0] }} 
                    transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                    className="w-full max-w-[280px] bg-[#12d8ff] border-4 border-black p-4 shadow-neo flex flex-col items-center gap-3 rotate-[2deg] hover:rotate-[0deg] transition-all"
                >
                    <div className="grid grid-cols-3 gap-2 w-full">
                        <div className="h-10 border-2 border-black bg-[#ff60b6]"></div>
                        <div className="h-10 border-2 border-black bg-[#a3ff12] col-span-2"></div>
                        <div className="h-10 border-2 border-black bg-[#ffdd00] col-span-2"></div>
                        <div className="h-10 border-2 border-black bg-white"></div>
                    </div>
                    <div className="w-full text-center border-t-4 border-black pt-2 mt-2">
                         <span className="font-black text-black uppercase tracking-tighter text-sm">Building the Web</span>
                    </div>
                </motion.div>
            </div>
        </div>

        <hr className="border-4 border-black dark:border-white mb-8" />

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-3 mb-8">
          {categories.map((category) => {
            const count = category === 'All' ? projects.length : projects.filter(p => p.category === category).length;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-sm font-black uppercase tracking-tighter transition-all cursor-target border-4 border-black dark:border-white ${
                  activeCategory === category
                    ? "bg-[#12d8ff] text-black shadow-neo translate-x-[-2px] translate-y-[-2px]"
                    : "bg-white dark:bg-slate-900 text-black dark:text-white hover:bg-[#a3ff12] hover:shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px]"
                }`}
              >
                {category} <span className="ml-1 opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        {/* Featured Project */}
        <AnimatePresence mode="wait">
          {featuredProject && (
            <motion.div
              key={`featured-${featuredProject.slug}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mb-6"
            >
              <Link href={featuredProject.link} className="block cursor-target group">
                <div className="relative border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                  <div className="relative flex flex-col md:flex-row z-0">
                    {/* Image */}
                    <div className="relative w-full md:w-1/2 h-56 md:h-72 overflow-hidden bg-slate-100 dark:bg-slate-800 border-r-0 md:border-r-4 border-black">
                      <Image
                        src={featuredProject.image}
                        alt={featuredProject.title}
                        fill
                        priority={true}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Pinned Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-tighter px-3 py-1.5 border-2 border-black bg-[#ff60b6] text-black shadow-neo">
                          <Pin size={12} /> Featured
                        </span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex-1 p-6 md:p-8 flex flex-col justify-center">
                      <span className="text-xs font-black uppercase tracking-tighter px-2.5 py-1 border-2 border-black bg-[#a3ff12] text-black w-fit mb-4">
                        {featuredProject.category}
                      </span>
                      <h2 className="text-2xl md:text-3xl font-black uppercase tracking-tighter text-black dark:text-white group-hover:text-blue-600 transition-colors mb-3">
                        {featuredProject.title}
                      </h2>
                      <p className="text-sm font-bold text-black/60 dark:text-white/60 leading-relaxed line-clamp-3 mb-5">
                        {featuredProject.description}
                      </p>
                      <div className="flex items-center gap-2.5 text-black dark:text-white">
                        {featuredProject.tech.map((icon, i) => (
                          <span key={i} className="p-2 border-2 border-black bg-[#ffdd00] text-black">
                            {icon}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid */}
        <motion.div layout className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          <AnimatePresence mode='popLayout'>
            {restProjects.map((project) => (
              <motion.div
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: -10 }}
                transition={{ duration: 0.35 }}
              >
                <Link href={project.link} className="block h-full cursor-target group">
                  <div className="relative flex flex-col h-full border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all">
                    {/* Image */}
                    <div className="relative w-full h-52 overflow-hidden bg-slate-100 dark:bg-slate-800 border-b-4 border-black z-0">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="absolute bottom-4 left-4">
                        <span className="inline-flex items-center gap-1.5 text-black text-xs font-black uppercase tracking-tighter bg-[#12d8ff] px-3 py-1.5 border-2 border-black shadow-neo">
                          View Project <ArrowUpRight size={14} />
                        </span>
                      </div>
                      {/* Category Badge */}
                      <div className="absolute top-4 right-4">
                        <span className="text-xs font-black uppercase tracking-tighter px-2.5 py-1 border-2 border-black bg-[#a3ff12] text-black">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="relative p-5 flex flex-col flex-grow z-0">
                      <h3 className="text-xl font-black uppercase tracking-tighter text-black dark:text-white group-hover:text-blue-600 transition-colors mb-1.5">
                        {project.title}
                      </h3>
                      <p className="text-sm font-bold text-black/60 dark:text-white/60 line-clamp-2 leading-relaxed mb-4">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-2.5 mt-auto text-black dark:text-white">
                        {project.tech.map((icon, i) => (
                          <span key={i} className="p-1.5 border-2 border-black bg-[#ffdd00] text-black">
                            {icon}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.section>

      {/* GitHub CTA */}
      <motion.div 
        className="mb-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <Link
          href="https://github.com/tetraxion"
          target="_blank"
          className="cursor-target flex items-center justify-between p-6 border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all group"
        >
          <div>
            <h2 className="text-xl font-black uppercase tracking-tighter text-black dark:text-white">Explore More on GitHub</h2>
            <p className="text-sm font-bold text-black/60 dark:text-white/60">Check out my open-source contributions and experiments.</p>
          </div>
          <div className="flex items-center gap-3">
            <FaGithub className="text-3xl text-black dark:text-white" />
            <ArrowUpRight size={18} className="text-black dark:text-white" />
          </div>
        </Link>
      </motion.div>
    </>
  );
};
