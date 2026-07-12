"use client";

import Link from "next/link";
import { ArrowLeft, Home, SearchX } from "lucide-react";
import { MainContent } from "@/components/main-content";

export default function NotFound() {
  return (
    <MainContent>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4">
        {/* Icon Container */}
        <div className="relative mb-8">
          <div className="relative w-24 h-24 bg-[#ff60b6] border-4 border-black flex items-center justify-center shadow-neo-lg">
            <SearchX className="w-10 h-10 text-black" />
          </div>
        </div>

        {/* Text Content */}
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter text-black dark:text-white mb-4">
          404
        </h1>
        <p className="text-2xl font-black uppercase tracking-tighter text-black dark:text-white mb-2">
          Page Not Found
        </p>
        <p className="text-lg font-bold text-black/70 dark:text-white/70 max-w-lg mx-auto mb-10 leading-relaxed">
          Oops! It seems you&apos;ve ventured into the unknown. The page you&apos;re looking for has either been moved, deleted, or never existed.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link 
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border-4 border-black bg-[#a3ff12] text-black font-black uppercase tracking-tighter shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all cursor-target"
          >
            <Home size={18} />
            Back to Home
          </Link>
          <button 
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 border-4 border-black dark:border-white bg-white dark:bg-slate-900 text-black dark:text-white font-black uppercase tracking-tighter shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] hover:bg-[#ffdd00] transition-all cursor-target"
          >
            <ArrowLeft size={18} />
            Go Back
          </button>
        </div>
      </div>
    </MainContent>
  );
}
