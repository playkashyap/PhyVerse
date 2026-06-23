"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Search, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GithubIcon } from "@/components/icons";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-brand-border bg-brand-background/80 backdrop-blur-md transition-all">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-transparent transition-transform">
            <svg className="size-8 group-hover:rotate-12 transition-transform duration-300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="50" cy="50" r="10" fill="var(--color-brand-purple)" />
              <ellipse cx="50" cy="50" rx="40" ry="14" stroke="var(--color-brand-purple)" strokeWidth="4" transform="rotate(-30 50 50)" />
              <ellipse cx="50" cy="50" rx="40" ry="14" stroke="var(--color-brand-purple)" strokeWidth="4" transform="rotate(30 50 50)" />
              <ellipse cx="50" cy="50" rx="40" ry="14" stroke="var(--color-brand-purple)" strokeWidth="4" transform="rotate(90 50 50)" />
              <circle cx="22" cy="34" r="6.5" fill="var(--color-brand-pink)" />
              <circle cx="78" cy="34" r="6.5" fill="var(--color-brand-blue)" />
              <circle cx="50" cy="90" r="6.5" fill="var(--color-brand-yellow)" />
            </svg>
          </div>
          <span className="text-xl font-black tracking-tight text-brand-text">
            Phy<span className="text-brand-purple">Verse</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/#explore" className="text-sm font-bold text-brand-text/75 hover:text-brand-purple hover:underline underline-offset-4 transition-colors">
            Explore
          </Link>
          <Link href="/#exhibits" className="text-sm font-bold text-brand-text/75 hover:text-brand-purple hover:underline underline-offset-4 transition-colors">
            Exhibits
          </Link>
          <Link href="/#labs" className="text-sm font-bold text-brand-text/75 hover:text-brand-purple hover:underline underline-offset-4 transition-colors">
            Labs
          </Link>
          <Link href="/#lessons" className="text-sm font-bold text-brand-text/75 hover:text-brand-purple hover:underline underline-offset-4 transition-colors">
            Lessons
          </Link>
          <Link href="/#community" className="text-sm font-bold text-brand-text/75 hover:text-brand-purple hover:underline underline-offset-4 transition-colors">
            Community
          </Link>
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button className="p-2.5 rounded-full text-brand-text/75 hover:bg-white hover:text-brand-purple transition-all bg-white border border-brand-border shadow-xs cursor-pointer">
            <Search className="size-4" />
          </button>
          <Button size="sm" className="rounded-full bg-[#0F172A] hover:bg-brand-text text-white gap-2 font-bold px-5 h-10 shadow-xs border-none cursor-pointer" asChild>
            <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
              <GithubIcon className="size-4 fill-white" />
              <span>GitHub</span>
            </a>
          </Button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex md:hidden items-center gap-3">
          <button className="p-2 rounded-xl text-brand-text/75 hover:bg-white hover:text-brand-purple transition-all">
            <Search className="size-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl text-brand-text/75 hover:bg-white hover:text-brand-purple transition-all"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-brand-border bg-brand-background px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex flex-col gap-4">
            <Link
              href="/#explore"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-brand-text/80 hover:text-brand-purple"
            >
              Explore
            </Link>
            <Link
              href="/#exhibits"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-brand-text/80 hover:text-brand-purple"
            >
              Exhibits
            </Link>
            <Link
              href="/#labs"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-brand-text/80 hover:text-brand-purple"
            >
              Labs
            </Link>
            <Link
              href="/#lessons"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-brand-text/80 hover:text-brand-purple"
            >
              Lessons
            </Link>
            <Link
              href="/#community"
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-bold text-brand-text/80 hover:text-brand-purple"
            >
              Community
            </Link>
          </div>
          <div className="flex flex-col gap-2 pt-4 border-t border-brand-border">
            <Button className="w-full rounded-full justify-center font-bold bg-[#0F172A] hover:bg-brand-text text-white h-10 border-none cursor-pointer" asChild>
              <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer">
                <GithubIcon className="size-4 mr-2 fill-white" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
