import React from "react";
import Link from "next/link";
import { GithubIcon } from "@/components/icons";

export default function Footer() {
  return (
    <footer className="border-t border-brand-border bg-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-brand-border pb-8">
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-transparent">
              <svg className="size-7" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="10" fill="#6C63FF" />
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#6C63FF" strokeWidth="4" transform="rotate(-30 50 50)" />
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#6C63FF" strokeWidth="4" transform="rotate(30 50 50)" />
                <ellipse cx="50" cy="50" rx="40" ry="14" stroke="#6C63FF" strokeWidth="4" transform="rotate(90 50 50)" />
                <circle cx="22" cy="34" r="6.5" fill="#EC4899" />
                <circle cx="78" cy="34" r="6.5" fill="#5CC8FF" />
                <circle cx="50" cy="90" r="6.5" fill="#FACC15" />
              </svg>
            </div>
            <span className="text-lg font-black tracking-tight text-brand-text">
              Phy<span className="text-brand-purple">Verse</span>
            </span>
          </div>
          
          <p className="text-xs font-semibold text-brand-muted text-center sm:text-right">
            Physics you can touch. Interactive open-source science museum.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-[11px] font-bold text-brand-muted">
          <p>&copy; {new Date().getFullYear()} PhyVerse Contributors. Licensed under MIT.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="hover:text-brand-purple transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-brand-purple transition-colors">Terms of Use</Link>
            <a href="https://github.com/playkashyap/PhyVerse" target="_blank" rel="noopener noreferrer" className="hover:text-brand-purple transition-colors flex items-center gap-1">
              <GithubIcon className="size-3" />
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
