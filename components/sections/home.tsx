'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    FaNodeJs, FaGithub, FaLinkedin, FaCode, FaLaravel, FaPython, FaMobileAlt, FaLaptopCode, FaServer
} from 'react-icons/fa';
import {
    SiHtml5, SiTypescript, SiReact, SiTailwindcss,
    SiMysql, SiPostgresql, SiFirebase, SiFigma, SiExpo, SiGit, SiNextdotjs, SiVite,
    SiFlutter, SiGetx, SiDart, SiSupabase, SiDocker, SiScrumalliance, SiJira
} from "react-icons/si";
import { User, Briefcase, Award, Mail, LayoutPanelLeft, Download, ArrowRight, Terminal } from 'lucide-react';

import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { useRouter } from "next/navigation";
import { projects } from "@/lib/project";

const roles = ["Mobile Developer.", "Frontend Engineer.", "AI Engineer.", "Fullstack Web Engineer."];

export const HomeSection = () => {
    const router = useRouter();
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [roles.length]);

    const skillCategories = [
        {
            title: "Mobile Development",
            icon: <FaMobileAlt size={18} />,
            color: "text-blue-500",
            bg: "bg-blue-500/10",
            skills: [
                { name: "Flutter", icon: SiFlutter },
                { name: "Dart", icon: SiDart },
                { name: "GetX", icon: SiGetx },
                { name: "Bloc", icon: SiFlutter },
                { name: "Expo", icon: SiExpo },
            ]
        },
        {
            title: "Frontend & Web",
            icon: <FaLaptopCode size={18} />,
            color: "text-orange-500",
            bg: "bg-orange-500/10",
            skills: [
                { name: "React", icon: SiReact },
                { name: "Next.js", icon: SiNextdotjs },
                { name: "TypeScript", icon: SiTypescript },
                { name: "Tailwind CSS", icon: SiTailwindcss },
                { name: "Vite", icon: SiVite },
                { name: "HTML/CSS", icon: SiHtml5 },
            ]
        },
        {
            title: "Backend & Database",
            icon: <FaServer size={18} />,
            color: "text-emerald-500",
            bg: "bg-emerald-500/10",
            skills: [
                { name: "Node.js", icon: FaNodeJs },
                { name: "Python", icon: FaPython },
                { name: "Laravel", icon: FaLaravel },
                { name: "Firebase", icon: SiFirebase },
                { name: "Supabase", icon: SiSupabase },
                { name: "PostgreSQL", icon: SiPostgresql },
                { name: "MySQL", icon: SiMysql },
            ]
        },
        {
            title: "Tools & Methodology",
            icon: <Terminal size={18} />,
            color: "text-slate-500",
            bg: "bg-slate-500/10",
            skills: [
                { name: "Git", icon: SiGit },
                { name: "Docker", icon: SiDocker },
                { name: "Figma", icon: SiFigma },
                { name: "Scrum", icon: SiJira },
                { name: "Agile", icon: SiScrumalliance },
            ]
        }
    ];

    const sections = [
        {
            icon: Briefcase,
            title: "Project Showcase",
            desc: "Explore my latest works combining creativity with practical solutions.",
            href: "/projects",
            color: "text-blue-500"
        },
        {
            icon: User,
            title: "About Me",
            desc: "My background, skills, and passions.",
            href: "/about",
            color: "text-slate-500"
        },
        {
            icon: Award,
            title: "Certificates",
            desc: "Highlights of achievements and learning.",
            href: "/certificate",
            color: "text-amber-500"
        },
        {
            icon: Mail,
            title: "Contact",
            desc: "Let's collaborate on your next big idea.",
            href: "/contact",
            color: "text-emerald-500"
        },
    ];

    return (
        <div className="relative w-full pb-10">


            {/* === Hero Section === */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-14 mt-0 w-full flex flex-col lg:flex-row items-center lg:items-start gap-10 lg:gap-16 justify-between"
            >
                {/* Left Side (Text) */}
                <div className="flex-1 max-w-3xl">
                    {/* Status Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 border-4 border-black dark:border-white bg-[#a3ff12] text-sm font-black uppercase tracking-tighter mb-8 text-black shadow-neo">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-black opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-black"></span>
                        </span>
                        Available for work
                    </div>
                    
                    {/* Typography */}
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter leading-none mb-8 text-black dark:text-white">
                        Hi, I&apos;m <br className="hidden md:block" />
                        <span className="bg-[#ff60b6] dark:bg-pink-500 px-4 py-2 border-4 border-black dark:border-white inline-block rotate-[-1deg] shadow-neo">
                            Dwi Lutfi
                        </span>
                    </h1>
                    
                    <div className="text-xl md:text-2xl lg:text-3xl text-black dark:text-white font-black uppercase tracking-tighter h-12 flex items-center mb-6">
                        <span className="shrink-0">I build</span>
                        <div className="ml-3 relative w-full min-w-0 sm:min-w-[300px] md:min-w-[450px] overflow-hidden h-full flex items-center">
                            <AnimatePresence mode="wait">
                                <motion.span
                                    key={currentRoleIndex}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    exit={{ y: -20, opacity: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="absolute left-0 bg-[#12d8ff] border-4 border-black dark:border-white px-3 py-1 text-black whitespace-nowrap shadow-neo"
                                >
                                    {roles[currentRoleIndex]}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>

                    <p className="text-sm md:text-base text-black/80 dark:text-white/80 font-bold leading-relaxed max-w-2xl mb-10">
                        A dedicated Software Engineer and <strong className="bg-[#ffdd00] border-2 border-black dark:border-white px-1 text-black">Cum Laude</strong> graduate from <strong className="bg-[#ffdd00] border-2 border-black dark:border-white px-1 text-black">Telkom University Surabaya</strong>. 
                        I specialize in bridging the gap between innovative design and robust engineering, architecting high-performance solutions across <strong className="font-black text-black dark:text-white">Fullstack Web</strong>, <strong className="font-black text-black dark:text-white">Mobile</strong>, and <strong className="font-black text-black dark:text-white">AI integrations</strong>. 
                        Driven by a passion for clean code and scalable architecture, I transform complex challenges into elegant digital experiences.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-4">
                        <a href="/CV-DwiLutfi.pdf" download className="cursor-target">
                            <Button className="rounded-none h-12 px-6 border-4 border-black dark:border-white bg-[#ff60b6] text-black hover:bg-[#ff60b6]/80 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-base font-black uppercase tracking-tighter cursor-target">
                                <Download size={18} className="mr-2" /> 
                                Download CV
                            </Button>
                        </a>
                        <Button variant="outline" className="rounded-none h-12 px-6 border-4 border-black dark:border-white bg-white dark:bg-slate-900 hover:bg-[#a3ff12] dark:hover:bg-[#a3ff12] hover:text-black shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-base font-black uppercase tracking-tighter text-black dark:text-white cursor-target" onClick={() => router.push('/projects')}>
                            View Projects
                            <ArrowRight size={18} className="ml-2" />
                        </Button>
                        
                        <div className="flex items-center gap-3 ml-2 md:ml-4">
                            <Link href="https://github.com/tetraxion" target="_blank" rel="noopener noreferrer" className="p-3 border-4 border-black dark:border-white bg-white dark:bg-slate-900 hover:bg-[#ffdd00] shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-black dark:text-white cursor-target">
                                <FaGithub size={22} />
                            </Link>
                            <Link href="https://www.linkedin.com/in/dwi-lutfi-988026277/" target="_blank" rel="noopener noreferrer" className="p-3 border-4 border-black dark:border-white bg-white dark:bg-slate-900 hover:bg-[#12d8ff] shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-black dark:text-white cursor-target">
                                <FaLinkedin size={22} />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Right Side (Graphic/Interactive Element) */}
                <div className="hidden lg:flex w-full lg:w-[400px] flex-col gap-6 mt-8 lg:mt-0 relative">
                     {/* Code Block Terminal */}
                     <motion.div 
                        animate={{ y: [0, -10, 0] }} 
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="w-full bg-[#ffdd00] border-4 border-black p-5 shadow-neo-lg rotate-[2deg] hover:rotate-[0deg] transition-transform duration-300 z-10"
                     >
                         <div className="flex gap-2 mb-4 border-b-4 border-black pb-4">
                             <div className="w-4 h-4 rounded-full bg-[#ff60b6] border-2 border-black"></div>
                             <div className="w-4 h-4 rounded-full bg-[#12d8ff] border-2 border-black"></div>
                             <div className="w-4 h-4 rounded-full bg-[#a3ff12] border-2 border-black"></div>
                         </div>
                         <div className="font-mono text-sm font-bold text-black space-y-2">
                             <p><span className="text-pink-600">const</span> engineer = <span className="text-blue-600">new</span> <span className="text-black">Developer</span>();</p>
                             <p>engineer.<span className="text-blue-600">setSkills</span>([</p>
                             <p className="pl-4">&apos;Laravel&apos;, &apos;Next.js&apos;,</p>
                             <p className="pl-4">&apos;Flutter&apos;, &apos;AI&apos;</p>
                             <p>]);</p>
                             <p className="mt-4 text-black/60">// Always building...</p>
                             <p className="animate-pulse">_</p>
                         </div>
                     </motion.div>

                     {/* Secondary floating badge */}
                     <motion.div 
                        animate={{ y: [0, 10, 0] }} 
                        transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                        className="w-[80%] ml-auto bg-[#12d8ff] border-4 border-black p-4 shadow-neo rotate-[-3deg] hover:rotate-[0deg] transition-transform duration-300 flex items-center gap-4 z-0"
                     >
                         <div className="p-3 bg-white border-4 border-black">
                             <FaCode size={24} className="text-black" />
                         </div>
                         <div className="flex-1">
                             <p className="font-black uppercase tracking-tighter text-black text-sm">Clean Code</p>
                             <p className="font-bold text-xs text-black/70">Scalable Arch</p>
                         </div>
                     </motion.div>
                </div>
            </motion.section>

            {/* === Stats Section === */}
            <motion.section
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-50px" }}
                className="mb-14"
            >
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { value: "12+", label: "Projects Built", color: "text-black", bg: "bg-[#12d8ff]" },
                        { value: "5+", label: "Work Experience", color: "text-black", bg: "bg-[#a3ff12]" },
                        { value: "25+", label: "Technologies", color: "text-black", bg: "bg-[#ffdd00]" },
                        { value: "3.82", label: "GPA Score", color: "text-black", bg: "bg-[#ff60b6]" },
                    ].map((stat, idx) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.4, delay: idx * 0.08 }}
                            viewport={{ once: true }}
                            className={`relative p-5 border-4 border-black dark:border-white ${stat.bg} shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all text-center group overflow-hidden`}
                        >
                            <p className={`relative text-3xl md:text-4xl font-black ${stat.color} mb-1 tracking-tighter uppercase italic`}>
                                {stat.value}
                            </p>
                            <p className="text-xs font-black uppercase tracking-widest text-black/70">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* === Skills Section === */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-100px" }}
                className="mb-24"
            >
                <div className="flex items-center mb-10">
                    <div className="p-2.5 border-4 border-black dark:border-white bg-[#ffdd00] mr-4 shadow-neo text-black">
                        <FaCode size={20} />
                    </div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-black dark:text-white">Technical Skills</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                    {skillCategories.map((category, idx) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="h-full"
                        >
                            <div className="relative h-full p-6 border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all group/skill">
                                <div className="relative flex items-center gap-3 mb-6">
                                    <span className={`p-2 border-2 border-black dark:border-white ${category.bg} text-black`}>
                                        {category.icon}
                                    </span>
                                    <h3 className="text-xl font-black uppercase tracking-tighter text-black dark:text-white">{category.title}</h3>
                                </div>
                                
                                <div className="flex flex-wrap gap-2.5">
                                    {category.skills.map((skill) => {
                                        const Icon = skill.icon;
                                        return (
                                            <div 
                                                key={skill.name} 
                                                className="flex items-center gap-2 px-3 py-2 border-2 border-black dark:border-white bg-[#fffbea] dark:bg-slate-700 text-sm font-black uppercase tracking-tighter text-black dark:text-white hover:bg-[#ffdd00] transition-colors"
                                            >
                                                <Icon size={16} />
                                                {skill.name}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* === Featured Sections === */}
            <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true, margin: "-100px" }}
            >
                <div className="flex items-center mb-10">
                    <div className="p-2.5 border-4 border-black dark:border-white bg-[#12d8ff] mr-4 shadow-neo text-black">
                        <LayoutPanelLeft strokeWidth={2} size={20} />
                    </div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter text-black dark:text-white">Explore More</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {sections.map((sec, index) => {
                        const isLarge = index === 0; 
                        return (
                            <motion.div
                                key={sec.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className={`
                                    ${isLarge ? "md:col-span-2 lg:col-span-2" : "md:col-span-1 lg:col-span-1"}
                                    h-full
                                `}
                            >
                                <Link href={sec.href} className="block h-full outline-none cursor-target group">
                                    <div className="relative overflow-hidden h-full p-8 border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all flex flex-col justify-between">
                                        <div className="relative">
                                            <div className="flex items-center justify-between mb-6">
                                                <div className={`p-3 border-4 border-black dark:border-white bg-[#ffdd00] text-black`}>
                                                    <sec.icon size={24} />
                                                </div>
                                                <ArrowRight size={24} className="text-black dark:text-white" />
                                            </div>
                                            
                                            <h3 className="text-2xl font-black uppercase tracking-tighter mb-3 text-black dark:text-white">
                                                {sec.title}
                                            </h3>
                                            <p className="text-black/70 dark:text-white/70 text-lg font-bold">
                                                {sec.desc}
                                            </p>
                                        </div>

                                        {isLarge && (
                                            <div className="hidden sm:flex mt-8 gap-4 w-full h-32">
                                                {projects.slice(0, 2).map((project, i) => (
                                                    <div 
                                                        key={project.slug} 
                                                        className={`relative flex-1 overflow-hidden border-4 border-black dark:border-white bg-slate-100 dark:bg-slate-800 cursor-target shadow-neo ${i===1 ? 'hidden md:block' : ''}`}
                                                        onClick={(e) => {
                                                            e.preventDefault();
                                                            router.push(`/projects/${project.slug}`);
                                                        }}
                                                    >
                                                        <Image
                                                            src={project.image}
                                                            alt={project.title}
                                                            fill
                                                            className="object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </Link>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.section>
        </div>
    );
};
