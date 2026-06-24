"use client"

import React, { useState, useEffect } from "react"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Leva } from "leva"

export function Providers({ children }: { children: React.ReactNode }) {
  const [isDebug, setIsDebug] = useState(false)

  useEffect(() => {
    const isDev = process.env.NODE_ENV === "development";
    const hasEnvDebug = typeof process.env.NEXT_PUBLIC_DEBUG !== "undefined" && process.env.NEXT_PUBLIC_DEBUG !== "";
    const isEnvDebug = process.env.NEXT_PUBLIC_DEBUG === "true";
    
    // 1. Determine base state (respect NEXT_PUBLIC_DEBUG explicitly if set; fallback to isDev)
    let debugState = hasEnvDebug ? isEnvDebug : isDev;

    // 2. Check URL parameters (e.g. ?debug=true or ?debug=false)
    const params = new URLSearchParams(window.location.search);
    const debugParam = params.get("debug");

    if (debugParam === "true") {
      debugState = true;
      localStorage.setItem("debug_mode", "true");
    } else if (debugParam === "false") {
      debugState = false;
      localStorage.setItem("debug_mode", "false");
    } else {
      // 3. Only fallback to localStorage if NEXT_PUBLIC_DEBUG is NOT explicitly defined in env
      if (!hasEnvDebug) {
        const stored = localStorage.getItem("debug_mode");
        if (stored === "true") {
          debugState = true;
        } else if (stored === "false") {
          debugState = false;
        }
      }
    }

    setIsDebug(debugState);
  }, []);

  return (
    <TooltipProvider>
      <Leva hidden={!isDebug} />
      {children}
    </TooltipProvider>
  )
}

