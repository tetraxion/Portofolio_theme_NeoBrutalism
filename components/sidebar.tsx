
"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { House, User, Phone, FolderGit, FileBadge, Menu, X, Sun, Moon } from "lucide-react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { SiGmail } from "react-icons/si";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { VscVerifiedFilled } from "react-icons/vsc";
import Image from "next/image";

export const Sidebar = () => {
    const pathname = usePathname();
    console.log("Sidebar v2 rendered");
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => setMounted(true), []);

    const toggleSidebar = () => setIsOpen(!isOpen);

    if (!mounted) return null;

    return (
        <>
            {/* MOBILE NAVBAR */}
            <div className="flex md:hidden items-center justify-between p-4 fixed top-0 left-0 right-0 z-50 bg-[#ff60b6] dark:bg-pink-600 border-b-4 border-black text-black dark:text-white">
                {/* Left */}
                <div className="flex items-center gap-2">
                    <Image
                        width={32}
                        height={32}
                        src="/image/foto_prib.webp"
                        alt="Foto Pribadi"
                        className="w-8 h-8 rounded-full object-cover border-2 border-black"
                    />
                    <span className="font-black italic uppercase tracking-tighter text-sm">Dwi Lutfi T.I</span>
                    <VscVerifiedFilled size={20} className="text-black dark:text-white" />
                </div>

                {/* Right */}
                <div className="flex items-center gap-3">


                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-md transition-colors duration-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                    >
                        {isOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* SIDEBAR MOBILE */}
            <AnimatePresence>
                {isOpen && (
                    <motion.aside
                        key="sidebar"
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        className="fixed top-0 left-0 w-64 h-screen z-40 p-6 pt-20 shadow-neo bg-[#fffbea] dark:bg-slate-900 border-r-4 border-black md:hidden"
                    >
                        <SidebarContent
                            pathname={pathname}
                            theme={theme}
                            setTheme={setTheme}
                            onClose={() => setIsOpen(false)}
                        />
                    </motion.aside>
                )}
            </AnimatePresence>

            {/* DESKTOP SIDEBAR */}
            <aside className="hidden md:flex flex-col w-64 p-6 h-screen sticky top-0 border-r-4 border-black dark:border-white bg-[#fffbea] dark:bg-[#09090b]">
                <SidebarContent pathname={pathname} theme={theme} setTheme={setTheme} />
            </aside>

            {/* BACKDROP */}
            {isOpen && (
                <div className="fixed inset-0 z-30 bg-black/40 md:hidden" onClick={toggleSidebar} />
            )}
        </>
    );
};

interface SidebarContentProps {
    pathname: string | null;
    theme: string | undefined;
    setTheme: (theme: string) => void;
    onClose?: () => void;
}

function SidebarContent({
    pathname,
    theme,
    setTheme,
    onClose,
}: SidebarContentProps) {
    const menuItems = [
        { name: "Home", icon: <House size={18} />, path: "/" },
        { name: "About", icon: <User size={18} />, path: "/about" },
        { name: "Projects", icon: <FolderGit size={18} />, path: "/projects" },
        { name: "Certificate", icon: <FileBadge size={18} />, path: "/certificate" },
        { name: "Contact", icon: <Phone size={18} />, path: "/contact" },
    ];

    return (
        <div className="flex flex-col h-full">
            <div className="my-5 flex flex-col items-center text-center">
                 {/* Profil Image (Neo) */}
                <div className="p-1 rounded-full border-4 border-black dark:border-white bg-[#a3ff12] dark:bg-lime-500 hidden md:block shadow-neo">
                    <Image
                        src="/image/foto_prib.webp"
                        alt="Foto Pribadi"
                        width={80}
                        height={80}
                        priority={true}
                        className="w-20 h-20 object-cover rounded-full border-4 border-black"
                    />
                </div>
                <Link
                    href="/"
                    className="hidden md:block text-lg font-black uppercase tracking-tighter mt-3 transition-colors duration-300 text-black dark:text-white"
                >
                    Dwi Lutfi Taufiq Ihsani
                </Link>
                <p className="hidden md:block text-sm font-bold bg-black text-white dark:bg-white dark:text-black px-2 py-0.5 mt-1 rotate-[-2deg]">@tetraxion</p>

            </div>

            <hr className="mb-8 border-t-4 border-black dark:border-white mt-6" />

            <nav className="flex-grow">
                <ul className="space-y-2">
                    {menuItems.map((item) => {
                        const isActive = item.path === '/' 
                            ? pathname === '/' 
                            : pathname?.startsWith(item.path) ?? false;
                        return (
                            <li key={item.name}>
                                <Link
                                    href={item.path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-none border-4 border-black transition-all duration-200 group ${
                                        isActive
                                            ? "bg-[#12d8ff] dark:bg-cyan-500 text-black font-black shadow-neo translate-x-[-2px] translate-y-[-2px]"
                                            : "bg-white dark:bg-slate-800 text-black dark:text-white font-bold hover:bg-[#a3ff12] dark:hover:bg-lime-500 hover:shadow-neo hover:translate-x-[-2px] hover:translate-y-[-2px]"
                                    }`}
                                >
                                    <span className="text-black dark:text-white">
                                        {item.icon}
                                    </span>
                                    <span className="font-medium text-sm">{item.name}</span>
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="mt-auto">
                <hr className="my-5 border-t-4 border-black dark:border-white" />
                <div className="text-center text-black dark:text-white">
                    <div className="flex justify-center gap-3 mb-4">
                        <a href="mailto:lutfid955@gmail.com" target="_blank" rel="noopener noreferrer" className="p-2 border-2 border-black dark:border-white hover:bg-[#ff60b6] transition-colors text-black dark:text-white"><SiGmail size={18} /></a>
                        <a href="https://www.linkedin.com/in/dwi-lutfi-988026277/" target="_blank" rel="noopener noreferrer" className="p-2 border-2 border-black dark:border-white hover:bg-[#12d8ff] transition-colors text-black dark:text-white"><FaLinkedin size={18} /></a>
                        <a href="https://instagram.com/lutfid955" target="_blank" rel="noopener noreferrer" className="p-2 border-2 border-black dark:border-white hover:bg-[#a3ff12] transition-colors text-black dark:text-white"><FaInstagram size={18} /></a>
                        <a href="https://github.com/tetraxion" target="_blank" rel="noopener noreferrer" className="p-2 border-2 border-black dark:border-white hover:bg-[#ffdd00] transition-colors text-black dark:text-white"><FaGithub size={18} /></a>
                    </div>
                    <p className="text-xs font-black uppercase tracking-tighter">&copy; {new Date().getFullYear()} Dwi Lutfi</p>
                </div>
            </div>
        </div>
    );
}