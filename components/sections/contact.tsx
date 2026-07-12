'use client';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import React, { useRef } from 'react';
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { SiGmail } from 'react-icons/si';

const contacts = [
  {
    title: "Get in Touch",
    desc: "Feel free to drop me an email for questions or potential projects.",
    icon: <SiGmail />,
    link: "mailto:lutfid955@gmail.com",
    btn: "Send an Email",
    bg: "bg-[#ff60b6]",
    glow: "text-black",
  },
  {
    title: "Follow My Story",
    desc: "Stay updated with my latest moments and ideas.",
    icon: <FaInstagram />,
    link: "https://www.instagram.com/lutfid955/",
    btn: "Go to Instagram",
    bg: "bg-[#a3ff12]",
    glow: "text-black",
  },
  {
    title: "Professional Network",
    desc: "Let's connect and grow together in a professional space.",
    icon: <FaLinkedin />,
    link: "https://www.linkedin.com/in/dwi-lutfi-988026277/",
    btn: "Go to LinkedIn",
    bg: "bg-[#12d8ff]",
    glow: "text-black",
  },
  {
    title: "Discover My Code",
    desc: "Check out my projects and open-source contributions.",
    icon: <FaGithub />,
    link: "https://github.com/tetraxion",
    btn: "Go to GitHub",
    bg: "bg-[#ffdd00]",
    glow: "text-black",
  },
];

// 3D Contact Card Component
const ContactCard = ({ contact }: { contact: (typeof contacts)[0] }) => {
  const ref = useRef<HTMLAnchorElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={contact.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`relative border-4 border-black dark:border-white p-8 flex flex-col justify-between transition-all duration-300 cursor-target min-h-[220px] shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] ${contact.bg} ${contact.glow}`}
    >
      <div style={{ transform: "translateZ(50px)" }} className="flex justify-end text-black text-5xl">
        {contact.icon}
      </div>
      
      <div>
        <h3 className="text-2xl font-black uppercase tracking-tighter mb-2 text-black" style={{ transform: "translateZ(40px)" }}>{contact.title}</h3>
        <p className="text-sm font-bold text-black/70 leading-relaxed" style={{ transform: "translateZ(30px)" }}>{contact.desc}</p>
      </div>

      <div className="flex items-center justify-between mt-6">
        <span className="flex items-center gap-2 text-sm font-black uppercase tracking-tighter text-black" style={{ transform: "translateZ(40px)" }}>
          {contact.btn}
          <ArrowUpRight size={16} />
        </span>
      </div>
    </motion.a>
  );
};

// Main Contact Section
export const ContactSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mt-5"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
          <div className="flex-1 max-w-lg">
            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2.5 border-4 border-black dark:border-white bg-[#12d8ff] shadow-neo text-black">
                <MessageCircle size={20} />
              </div>
              <div>
                <h1 className="text-3xl font-black uppercase tracking-tighter text-black dark:text-white">Get in Touch</h1>
              </div>
            </div>
            <p className="text-black/70 dark:text-white/70 font-bold max-w-lg">
              I&apos;m currently available for freelance work and open to discussing new projects. Let&apos;s create something amazing together.
            </p>
          </div>
          
          {/* Graphic right side */}
          <div className="hidden lg:flex w-full lg:w-[350px] relative justify-end items-center z-10">
                <motion.div 
                    animate={{ rotate: [0, 8, 0], y: [0, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="w-56 bg-[#ff60b6] border-4 border-black p-6 shadow-neo flex flex-col items-center gap-3 rotate-[5deg] hover:rotate-[0deg] transition-all"
                >
                    <MessageCircle size={64} className="text-black" strokeWidth={1.5} />
                    <div className="w-full text-center border-t-4 border-black pt-2 mt-2">
                         <span className="font-black text-black uppercase tracking-tighter text-sm">Say Hello!</span>
                    </div>
                </motion.div>
          </div>
      </div>
      <hr className="border-4 border-black dark:border-white mb-8" />

      {/* Cards Grid */}
      <div className="grid md:grid-cols-2 gap-6" style={{ perspective: "1000px" }}>
        {contacts.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <ContactCard contact={c} />
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};