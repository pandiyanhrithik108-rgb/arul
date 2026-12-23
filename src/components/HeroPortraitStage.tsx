import React, { useRef, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data/resumeData';

export const HeroPortraitStage: React.FC = () => {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    if (autoOrbit) setAutoOrbit(false);

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const tiltY = (px - 0.5) * 18;
    const tiltX = (0.5 - py) * 14;
    const glareX = `${Math.round(px * 100)}%`;
    const glareY = `${Math.round(py * 100)}%`;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      el.style.setProperty('--glare-x', glareX);
      el.style.setProperty('--glare-y', glareY);
    });
  };

  const handlePointerLeave = () => {
    const el = stageRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--glare-x', '50%');
    el.style.setProperty('--glare-y', '35%');
  };

  const handleResetView = () => {
    handlePointerLeave();
    setAutoOrbit(true);
  };

  return (
    <div className="flex flex-col h-full">
      <div
        ref={stageRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="hero-stage-viewport relative w-full min-h-[450px] sm:min-h-[510px] lg:h-full select-none"
        aria-label="Interactive 3D portrait showcase of Arulnambi M"
      >
        <div className={`hero-stage-rig ${autoOrbit ? 'is-auto-orbit' : ''}`}>
          {/* Layer 0: 3D Perspective Floor Grid & Concentric Orbital Rings */}
          <div className="hero-layer-floor" aria-hidden="true" />
          <div className="hero-layer-orbit-ring-outer" aria-hidden="true" />
          <div className="hero-layer-orbit-ring" aria-hidden="true" />

          {/* Layer 1: Architectural Studio Backplate */}
          <div className="hero-layer-backplate" aria-hidden="true">
            <div className="hero-layer-rim" />
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute left-6 top-6 text-xs font-mono text-[#98A2B3]/70 tracking-wide">
              11.9416° N · 79.8083° E
            </div>
            <div className="absolute right-6 bottom-6 text-xs font-mono text-[#98A2B3]/60">
              Puducherry, IN
            </div>
          </div>

          {/* Layer 2: Cutout Portrait Elevated in Z-Space */}
          <div className="hero-layer-portrait">
            {!imageError ? (
              <img
                src={PROFILE.portraitSrc}
                alt="Portrait of Arulnambi M, Junior AWS DevOps and Cloud Engineer"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="hero-portrait-img"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#10141A] text-center px-6">
                <span className="font-display text-3xl font-semibold text-[#F4F5F7]">
                  {PROFILE.name}
                </span>
                <span className="mt-2 text-sm text-[#98A2B3]">{PROFILE.role}</span>
              </div>
            )}
          </div>

          {/* Layer 3: Foreground 3D Architectural Callouts */}
          <div className="hero-layer-callout-top rounded-xl px-4 py-3 max-w-[215px]">
            <p className="text-[11px] font-mono text-[#F2B705]">Primary Focus</p>
            <p className="mt-1 text-xs font-medium text-[#F4F5F7] leading-snug">
              Amazon ECS Fargate · VPC · Docker · CI/CD
            </p>
          </div>

          <div className="hero-layer-callout-bottom rounded-xl px-4 py-3 max-w-[235px]">
            <p className="text-[11px] font-mono text-[#98A2B3]">Recent Credential</p>
            <p className="mt-1 text-xs font-semibold text-[#F4F5F7]">
              IAMTECHNI Cloud Intern
            </p>
            <p className="mt-0.5 text-[11px] font-mono text-[#F2B705] tabular-nums">
              ID: IAMT-PRO-2026-7G34A
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Interactive Stage Mode Controls Below Frame */}
      <div className="mt-3 flex items-center justify-between gap-4 px-2 text-xs text-[#98A2B3]">
        <span>Move pointer across portrait to inspect 3D depth layers</span>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoOrbit((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/10 bg-[#10141A] text-[#F4F5F7] hover:border-[#F2B705]/50 transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
          >
            <Compass className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
            <span>{autoOrbit ? 'Orbit Active' : 'Enable Orbit'}</span>
          </button>
          <button
            type="button"
            onClick={handleResetView}
            aria-label="Reset 3D portrait perspective"
            className="inline-flex items-center justify-center p-1.5 rounded-lg border border-white/10 bg-[#10141A] text-[#98A2B3] hover:text-[#F4F5F7] hover:border-white/25 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
};
