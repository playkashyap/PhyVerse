"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isScrolled 
        ? "border-b border-slate-100/80 dark:border-slate-800/80 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md shadow-xs" 
        : "border-b border-transparent bg-transparent backdrop-blur-none"
    } overflow-hidden`}>
      {/* Background Ambient Glows */}
      <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-[#FDF4F5]/30 to-[#FFFBEB]/50 dark:via-purple-950/5 dark:to-orange-950/10 pointer-events-none transition-opacity duration-300 ${
        isScrolled ? "opacity-100" : "opacity-0"
      }`} />
      <div className={`absolute top-0 right-0 w-[400px] h-full bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.1),transparent_70%)] dark:bg-[radial-gradient(circle_at_top_right,rgba(251,146,60,0.05),transparent_70%)] pointer-events-none transition-opacity duration-300 ${
        isScrolled ? "opacity-100" : "opacity-0"
      }`} />
      
      {/* Premium Grain Texture Overlay */}
      <div 
        className={`absolute inset-0 pointer-events-none mix-blend-multiply dark:mix-blend-overlay transition-opacity duration-300 ${
          isScrolled ? "opacity-[0.035] dark:opacity-[0.025]" : "opacity-0"
        }`} 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }} 
      />

      <div className="relative z-10 container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">
        {/* Left side: Logo */}
        <div className="flex flex-1 justify-start">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-transparent transition-transform">
              <svg className="size-8 group-hover:rotate-12 transition-transform duration-300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Center Nucleus */}
                <circle cx="50" cy="50" r="8" fill="#F97316" stroke="#EAB308" strokeWidth="2" />
                {/* Orbits */}
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#EF4444" strokeWidth="4" transform="rotate(-30 50 50)" />
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#3B82F6" strokeWidth="4" transform="rotate(30 50 50)" />
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#8B5CF6" strokeWidth="4" transform="rotate(90 50 50)" />
                {/* Outer Electrons/Dots */}
                <circle cx="22" cy="34" r="6.5" fill="#EF4444" />
                <circle cx="78" cy="34" r="6.5" fill="#3B82F6" />
                <circle cx="50" cy="90" r="6.5" fill="#EAB308" />
              </svg>
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0B1329] dark:text-slate-100">
              PhyVerse
            </span>
          </Link>
        </div>

        {/* Center side: Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#explore" className="text-sm font-semibold text-[#0B1329]/80 dark:text-slate-300 hover:text-[#0B1329] dark:hover:text-white transition-colors">
            Explore
          </Link>
          <Link href="/#exhibits" className="text-sm font-semibold text-[#0B1329]/80 dark:text-slate-300 hover:text-[#0B1329] dark:hover:text-white transition-colors">
            Exhibits
          </Link>
          <Link href="/#labs" className="text-sm font-semibold text-[#0B1329]/80 dark:text-slate-300 hover:text-[#0B1329] dark:hover:text-white transition-colors">
            Labs
          </Link>
          <Link href="/#lessons" className="text-sm font-semibold text-[#0B1329]/80 dark:text-slate-300 hover:text-[#0B1329] dark:hover:text-white transition-colors">
            Lessons
          </Link>
          <Link href="/#community" className="text-sm font-semibold text-[#0B1329]/80 dark:text-slate-300 hover:text-[#0B1329] dark:hover:text-white transition-colors">
            Community
          </Link>
        </nav>

        {/* Right side: Desktop Controls */}
        <div className="hidden md:flex flex-1 justify-end items-center gap-3">
          <button className="flex items-center justify-center rounded-2xl text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xs cursor-pointer h-10 w-10">
            <Search className="size-4.5" />
          </button>
          <Button size="sm" className="rounded-full bg-[#0B1224] hover:bg-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800 text-white gap-2 font-bold px-5 h-10 shadow-xs border-none cursor-pointer" asChild>
            <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
              <GithubIcon className="size-4" />
              <span>GitHub</span>
            </a>
          </Button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all">
            <Search className="size-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4">
            <Link
              href="/#explore"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              Explore
            </Link>
            <Link
              href="/#exhibits"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              Exhibits
            </Link>
            <Link
              href="/#labs"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              Labs
            </Link>
            <Link
              href="/#lessons"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              Lessons
            </Link>
            <Link
              href="/#community"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              Community
            </Link>
          </div>
          <div className="flex flex-col gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
            <Button className="w-full rounded-full justify-center font-bold bg-[#0B1224] hover:bg-slate-800 dark:bg-slate-950 dark:hover:bg-slate-800 text-white h-10 border-none cursor-pointer" asChild>
              <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
                <GithubIcon className="size-4 mr-2" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
