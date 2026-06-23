"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Play, RotateCcw, Compass, ShieldAlert, Timer, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export default function ProjectileLab() {
  // Projectile simulation states
  const [angle, setAngle] = useState(45); // Degrees
  const [velocity, setVelocity] = useState(25); // m/s (mockup shows 25)
  const [gravity, setGravity] = useState(9.8); // m/s^2 (mockup shows 9.8)
  const [height, setHeight] = useState(2); // m (mockup shows 2)

  // Animation states
  const [isLaunching, setIsLaunching] = useState(false);
  const [animProgress, setAnimProgress] = useState(0);

  // Recalculate trajectory variables based on physics formulas
  const physicsData = useMemo(() => {
    const currentAngle = typeof angle === "number" ? angle : 45;
    const currentVelocity = typeof velocity === "number" ? velocity : 25;
    const currentGravity = typeof gravity === "number" ? gravity : 9.8;
    const currentHeight = typeof height === "number" ? height : 2;

    const angleRad = (currentAngle * Math.PI) / 180;
    const vSin = currentVelocity * Math.sin(angleRad);
    const vCos = currentVelocity * Math.cos(angleRad);

    // Quadratic equation for flight time: 0.5 * g * t^2 - vSin * t - y0 = 0
    // t = [vSin + sqrt(vSin^2 + 2 * g * y0)] / g
    const discriminant = vSin * vSin + 2 * currentGravity * currentHeight;
    const tFlight = (vSin + Math.sqrt(discriminant)) / currentGravity || 0.001;
    const range = vCos * tFlight || 0;
    const maxHeight = currentHeight + (vSin * vSin) / (2 * currentGravity) || 0;

    // Compute trajectory points for drawing & plotting
    const numPoints = 50;
    const points: [number, number][] = [];
    const dt = tFlight / (numPoints - 1);

    for (let i = 0; i < numPoints; i++) {
      const t = i * dt;
      const x = vCos * t;
      const y = currentHeight + vSin * t - 0.5 * currentGravity * t * t;
      // Clamp coordinates to prevent weird dips below 0 due to floating precision
      points.push([x, Math.max(y, 0)]);
    }

    return {
      tFlight,
      range,
      maxHeight,
      points
    };
  }, [angle, velocity, gravity, height]);

  // Handle the launch animation
  useEffect(() => {
    let animId: number;
    if (isLaunching) {
      const startTime = performance.now();
      const duration = 1500; // 1.5 seconds

      const updateAnim = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        setAnimProgress(progress);

        if (progress < 1) {
          animId = requestAnimationFrame(updateAnim);
        } else {
          setIsLaunching(false);
        }
      };

      animId = requestAnimationFrame(updateAnim);
    }
    return () => cancelAnimationFrame(animId);
  }, [isLaunching]);

  const handleLaunch = () => {
    if (!isLaunching) {
      setAnimProgress(0);
      setIsLaunching(true);
    }
  };

  // Find position of the animated projectile ball along the path
  const ballPos = useMemo(() => {
    const points = physicsData?.points || [];
    if (!points || points.length === 0) return [0, height];
    
    const idx = animProgress * (points.length - 1);
    const i = Math.floor(idx);
    const fraction = idx - i;
    
    if (i >= points.length - 1) return points[points.length - 1] || [0, 0];
    
    const p1 = points[i];
    const p2 = points[i + 1];
    
    if (!p1 || !p2) return points[0] || [0, 0];
    
    return [
      p1[0] + (p2[0] - p1[0]) * fraction,
      p1[1] + (p2[1] - p1[1]) * fraction
    ];
  }, [animProgress, physicsData, height]);

  // Dynamic Graph Scales to keep curves centered and perfectly fitted
  const graphLimits = useMemo(() => {
    const maxX = Math.max(physicsData.range * 1.15, 10);
    const maxY = Math.max(physicsData.maxHeight * 1.15, 5);
    return { maxX, maxY };
  }, [physicsData]);

  // Translate physics coordinates (x, y) to Simulation SVG viewBox (0,0 to 220,180)
  // Cannon is at x=25, ground y=160.
  const simPoints = useMemo(() => {
    const scaleX = 150 / graphLimits.maxX;
    const scaleY = 120 / graphLimits.maxY;
    
    return physicsData.points.map(([x, y]) => [
      25 + x * scaleX,
      160 - y * scaleY
    ]);
  }, [physicsData, graphLimits]);

  // Live positions translated
  const ballSimPos = useMemo(() => {
    const scaleX = 150 / graphLimits.maxX;
    const scaleY = 120 / graphLimits.maxY;
    return [
      25 + ballPos[0] * scaleX,
      160 - ballPos[1] * scaleY
    ];
  }, [ballPos, graphLimits]);

  return (
    <section id="labs" className="py-16 bg-brand-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Single Styled Featured Container */}
        <div className="bg-[#F5F3EC] border-2 border-brand-border rounded-[2.5rem] p-8 sm:p-10 shadow-xs relative overflow-hidden">
          
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-8">
            <h2 className="text-2xl font-black text-brand-text tracking-tight">
              Projectile Motion Lab
            </h2>
            <Badge className="bg-brand-purple hover:bg-brand-purple text-white px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest w-fit border-none">
              Featured Lab
            </Badge>
          </div>

          {/* Column Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* COLUMN 1: LIVE SIMULATOR PREVIEW */}
            <div className="lg:col-span-3 flex flex-col justify-between bg-white border border-brand-border rounded-3xl p-5 shadow-xs min-h-[320px]">
              <div className="flex-1 flex flex-col justify-center items-center relative overflow-hidden">
                <svg className="w-full aspect-[4/3.2] overflow-visible" viewBox="0 0 220 180">
                  {/* Ground Level */}
                  <line x1="10" y1="160" x2="210" y2="160" stroke="var(--color-brand-text)" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 10 160 L 210 160" stroke="var(--color-brand-green)" strokeWidth="3" opacity="0.3" />

                  {/* Height Pedestal (cannon base support) */}
                  <rect
                    x="20"
                    y={160 - (height * (120 / graphLimits.maxY))}
                    width="10"
                    height={height * (120 / graphLimits.maxY)}
                    fill="var(--color-brand-border)"
                    stroke="var(--color-brand-text)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />

                  {/* Dotted Trajectory Arc */}
                  <path
                    d={`M ${simPoints.map(p => p.join(',')).join(' L ')}`}
                    fill="none"
                    stroke="var(--color-brand-purple)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={isLaunching ? "none" : "4 4"}
                    opacity="0.85"
                  />

                  {/* Cannon Launcher */}
                  <g transform={`translate(25, ${160 - (height * (120 / graphLimits.maxY))})`}>
                    <circle cx="0" cy="0" r="5" fill="var(--color-brand-text)" />
                    {/* Rotated Barrel */}
                    <line
                      x1="0"
                      y1="0"
                      x2={14 * Math.cos((angle * Math.PI) / 180)}
                      y2={-14 * Math.sin((angle * Math.PI) / 180)}
                      stroke="var(--color-brand-text)"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Target Flag / Basket at final landing range */}
                  <g transform={`translate(${Math.min(25 + (physicsData.range * (150 / graphLimits.maxX)), 205)}, 160)`}>
                    <line x1="0" y1="0" x2="0" y2="-18" stroke="var(--color-brand-text)" strokeWidth="1.5" />
                    <polygon points="0,-18 8,-14 0,-10" fill="var(--color-brand-pink)" stroke="var(--color-brand-text)" strokeWidth="1" />
                    <circle cx="0" cy="0" r="2.5" fill="var(--color-brand-green)" />
                  </g>

                  {/* Animating Ball Element */}
                  {animProgress > 0 && animProgress < 1 && (
                    <circle cx={ballSimPos[0]} cy={ballSimPos[1]} r="5" fill="var(--color-brand-yellow)" stroke="var(--color-brand-text)" strokeWidth="1.5" />
                  )}
                </svg>
              </div>

              {/* Action Launch & Reset */}
              <div className="flex gap-2 mt-4 shrink-0">
                <Button
                  onClick={handleLaunch}
                  disabled={isLaunching}
                  className="flex-1 h-9 rounded-xl bg-brand-green text-white hover:bg-brand-green/90 font-bold shadow-xs gap-1.5 text-xs cursor-pointer"
                >
                  <Play className="size-3.5 fill-white" />
                  <span>{isLaunching ? "Launching..." : "Launch"}</span>
                </Button>
                <Button
                  variant="outline"
                  onClick={() => {
                    setAngle(45);
                    setVelocity(25);
                    setGravity(9.8);
                    setHeight(2);
                  }}
                  className="h-9 w-9 rounded-xl border-brand-border bg-white p-0 cursor-pointer"
                >
                  <RotateCcw className="size-3.5" />
                </Button>
              </div>
            </div>

            {/* COLUMN 2: INTERACTIVE SLIDERS */}
            <div className="lg:col-span-3 bg-white border border-brand-border rounded-3xl p-5 shadow-xs flex flex-col justify-between min-h-[320px]">
              <div className="space-y-4">
                {/* Slider 1: Velocity */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-brand-text">Velocity (m/s)</span>
                    <span className="font-black text-brand-purple">{velocity}</span>
                  </div>
                  <Slider
                    value={[velocity]}
                    onValueChange={(val: number[]) => { if (val && val.length > 0) setVelocity(val[0]); }}
                    min={5}
                    max={40}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Slider 2: Angle */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-brand-text">Angle (&deg;)</span>
                    <span className="font-black text-brand-purple">{angle}&deg;</span>
                  </div>
                  <Slider
                    value={[angle]}
                    onValueChange={(val: number[]) => { if (val && val.length > 0) setAngle(val[0]); }}
                    min={0}
                    max={90}
                    step={1}
                    className="w-full"
                  />
                </div>

                {/* Slider 3: Gravity */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-brand-text">Gravity (m/s&sup2;)</span>
                    <span className="font-black text-brand-purple">{gravity}</span>
                  </div>
                  <Slider
                    value={[gravity]}
                    onValueChange={(val: number[]) => { if (val && val.length > 0) setGravity(val[0]); }}
                    min={1.6}
                    max={25.0}
                    step={0.1}
                    className="w-full"
                  />
                </div>

                {/* Slider 4: Height */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-brand-text">Height (m)</span>
                    <span className="font-black text-brand-purple">{height}</span>
                  </div>
                  <Slider
                    value={[height]}
                    onValueChange={(val: number[]) => { if (val && val.length > 0) setHeight(val[0]); }}
                    min={0}
                    max={10}
                    step={0.5}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="text-[10px] font-bold text-brand-muted text-center leading-normal pt-2 shrink-0 border-t border-brand-border/40">
                Warp coordinates in real-time by adjusting physics constants.
              </div>
            </div>

            {/* COLUMN 3: METRICS VISUALS */}
            <div className="lg:col-span-3 flex flex-col gap-3 justify-between min-h-[320px]">
              
              {/* Metric 1: Range */}
              <div className="flex items-center justify-between p-4 bg-white border border-brand-border rounded-2xl shadow-xs flex-1">
                <div>
                  <div className="text-[10px] font-bold text-brand-muted uppercase tracking-wider">Range</div>
                  <div className="text-xl font-black text-brand-text mt-0.5">
                    {physicsData.range.toFixed(2)} m
                  </div>
                </div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-green/10 text-brand-green shrink-0">
                  <Compass className="size-5" />
                </div>
              </div>

              {/* Metric 2: Max Height */}
              <div className="flex items-center justify-between p-4 bg-white border border-brand-border rounded-2xl shadow-xs flex-1">
                <div>
                  <div className="text-[10px] font-bold text-brand-muted uppercase tracking-wider">Max Height</div>
                  <div className="text-xl font-black text-brand-text mt-0.5">
                    {physicsData.maxHeight.toFixed(2)} m
                  </div>
                </div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-orange/10 text-brand-orange shrink-0">
                  <ShieldAlert className="size-5" />
                </div>
              </div>

              {/* Metric 3: Flight Time */}
              <div className="flex items-center justify-between p-4 bg-white border border-brand-border rounded-2xl shadow-xs flex-1">
                <div>
                  <div className="text-[10px] font-bold text-brand-muted uppercase tracking-wider">Time of Flight</div>
                  <div className="text-xl font-black text-brand-text mt-0.5">
                    {physicsData.tFlight.toFixed(2)} s
                  </div>
                </div>
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue shrink-0">
                  <Timer className="size-5" />
                </div>
              </div>

            </div>

            {/* COLUMN 4: CARTESIAN TRAJECTORY PLOT */}
            <div className="lg:col-span-3 bg-white border border-brand-border rounded-3xl p-4 shadow-xs min-h-[320px] flex flex-col justify-between">
              
              <div className="flex justify-between items-center mb-2 shrink-0">
                <span className="text-xs font-black text-brand-text">Trajectory</span>
                <span className="text-[9px] font-black text-brand-purple uppercase bg-brand-purple/5 px-2 py-0.5 rounded-md border border-brand-purple/10">Dynamic Plot</span>
              </div>

              <div className="flex-1 flex items-center justify-center">
                <svg className="w-full aspect-[1/0.85] overflow-visible" viewBox="0 0 200 160">
                  {/* Grid Lines */}
                  {/* Horizontal */}
                  <line x1="30" y1="20" x2="185" y2="20" stroke="var(--color-brand-background)" strokeWidth="1.5" />
                  <line x1="30" y1="50" x2="185" y2="50" stroke="var(--color-brand-border)" strokeWidth="1.5" />
                  <line x1="30" y1="80" x2="185" y2="80" stroke="var(--color-brand-border)" strokeWidth="1.5" />
                  <line x1="30" y1="110" x2="185" y2="110" stroke="var(--color-brand-border)" strokeWidth="1.5" />
                  <line x1="30" y1="140" x2="185" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" />

                  {/* Vertical */}
                  <line x1="30" y1="20" x2="30" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" />
                  <line x1="68.75" y1="20" x2="68.75" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" opacity="0.4" />
                  <line x1="107.5" y1="20" x2="107.5" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" opacity="0.4" />
                  <line x1="146.25" y1="20" x2="146.25" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" opacity="0.4" />
                  <line x1="185" y1="20" x2="185" y2="140" stroke="var(--color-brand-border)" strokeWidth="1.5" />

                  {/* Axes lines */}
                  <line x1="30" y1="140" x2="190" y2="140" stroke="var(--color-brand-text)" strokeWidth="2" strokeLinecap="round" />
                  <line x1="30" y1="15" x2="30" y2="140" stroke="var(--color-brand-text)" strokeWidth="2" strokeLinecap="round" />

                  {/* Dynamic Axis Labels */}
                  {/* Y Axis (Height) */}
                  <text x="24" y="143" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="end">0</text>
                  <text x="24" y="83" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="end">{(graphLimits.maxY / 2).toFixed(1)}</text>
                  <text x="24" y="23" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="end">{graphLimits.maxY.toFixed(1)}</text>

                  {/* X Axis (Range) */}
                  <text x="30" y="151" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="middle">0</text>
                  <text x="107.5" y="151" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="middle">{(graphLimits.maxX / 2).toFixed(1)}</text>
                  <text x="185" y="151" fontSize="7" fontWeight="bold" fill="var(--color-brand-muted)" textAnchor="middle">{graphLimits.maxX.toFixed(1)}</text>

                  {/* Trajectory Parabolic Curve line */}
                  <path
                    d={`M ${physicsData.points.map(([x, y]) => {
                      const px = 30 + (x / graphLimits.maxX) * 155;
                      const py = 140 - (y / graphLimits.maxY) * 120;
                      return `${px},${py}`;
                    }).join(' L ')}`}
                    fill="none"
                    stroke="var(--color-brand-purple)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

            </div>

          </div>

          {/* BOTTOM ROW: TRY THIS LAB ACTION BUTTON */}
          <div className="flex justify-end pt-8">
            <Button className="h-10 px-6 rounded-full bg-brand-purple text-white hover:bg-brand-purple/90 font-bold shadow-xs gap-2 cursor-pointer">
              <span>Try this Lab</span>
              <ArrowRight className="size-4" />
            </Button>
          </div>

        </div>

      </div>
    </section>
  );
}
