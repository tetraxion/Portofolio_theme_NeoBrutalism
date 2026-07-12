'use client';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { useState } from 'react';
import { X, ExternalLink, Award } from 'lucide-react';
import { certificates, Certificate } from '@/lib/certificate';

type SelectedCertificate = Pick<Certificate, 'image' | 'link' | 'title'>;

export const CertificateSection = () => {
  const [selectedCert, setSelectedCert] = useState<SelectedCertificate | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mt-5"
    >
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-8">
            <div className="flex-1 max-w-2xl">
              {/* Header */}
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 border-4 border-black dark:border-white bg-[#ffdd00] shadow-neo text-black">
                  <Award size={20} />
                </div>
                <div>
                  <h1 className="text-3xl font-black uppercase tracking-tighter text-black dark:text-white">Licenses & Certifications</h1>
                </div>
              </div>
              <p className="text-black/70 dark:text-white/70 font-bold max-w-2xl">
                A curated list of my professional credentials and achievements, showcasing continuous learning and expertise.
              </p>
            </div>
            
            {/* Graphic right side */}
            <div className="hidden lg:flex w-full lg:w-[350px] relative justify-end items-center z-10">
                <motion.div 
                    animate={{ rotate: [0, -5, 0], y: [0, -10, 0] }} 
                    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                    className="w-48 bg-[#a3ff12] border-4 border-black p-6 shadow-neo flex flex-col items-center gap-3 rotate-[-5deg] hover:rotate-[0deg] transition-all relative z-10"
                >
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#ff60b6] border-4 border-black rounded-full z-10 shadow-neo"></div>
                    <Award size={64} className="text-black mt-2" strokeWidth={1.5} />
                    <div className="w-full text-center border-t-4 border-black pt-2 mt-2">
                         <span className="font-black text-black uppercase tracking-tighter text-xs">Top Performer</span>
                    </div>
                </motion.div>
            </div>
      </div>
      <hr className="border-4 border-black dark:border-white mb-8" />

      {/* Certificate List */}
      <div className="flex flex-col gap-4">
        {certificates.map((cert, index) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
            className="relative flex items-start gap-4 p-5 border-4 border-black dark:border-white bg-white dark:bg-slate-900 shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all group"
          >
            {/* Number */}
            <div className="relative flex-shrink-0 w-8 h-8 flex items-center justify-center text-sm font-black text-black bg-[#ffdd00] border-2 border-black z-0">
              {index + 1}
            </div>

            {/* Thumbnail */}
            <div className="relative flex-shrink-0 w-14 h-14 flex items-center justify-center bg-white border-2 border-black overflow-hidden z-0">
              <Image
                src={cert.image}
                alt={cert.title}
                width={48}
                height={48}
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div className="relative flex-grow min-w-0 z-0">
              <h3 className="font-black uppercase tracking-tighter text-black dark:text-white group-hover:text-blue-600 transition-colors truncate">
                {cert.title}
              </h3>
              <p className="text-sm font-bold text-black/60 dark:text-white/60">{cert.publisher}</p>
              {cert.date && (
                <p className="text-xs font-bold text-black/40 dark:text-white/40 mt-1">Issued {cert.date}</p>
              )}

              {/* Action Buttons */}
              <div className="mt-3 flex items-center gap-4">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="text-sm font-black uppercase tracking-tighter text-black dark:text-white underline hover:no-underline transition-colors cursor-target"
                >
                  View Certificate
                </button>
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-black uppercase tracking-tighter text-black dark:text-white underline hover:no-underline transition-colors inline-flex items-center gap-1"
                >
                  Verify <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md flex justify-center items-center z-50 p-4"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="relative max-w-4xl w-full bg-white dark:bg-slate-900 border-4 border-black dark:border-white shadow-neo-lg p-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-5">
                <h3 className="text-lg font-black uppercase tracking-tighter text-black dark:text-white pr-8">{selectedCert.title}</h3>
                <button
                  aria-label="Close modal"
                  className="p-2 border-2 border-black hover:bg-[#ff60b6] transition-colors"
                  onClick={() => setSelectedCert(null)}
                >
                  <X size={20} className="text-black" />
                </button>
              </div>
              <div className="relative w-full h-[65vh] overflow-hidden border-4 border-black bg-white">
                <Image src={selectedCert.image} alt={selectedCert.title} fill className="object-contain" />
              </div>
              <div className="mt-5 flex justify-end">
                <a
                  href={selectedCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#a3ff12] border-4 border-black text-black font-black uppercase tracking-tighter shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
                >
                  <ExternalLink size={16} /> Verify Credential
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};
