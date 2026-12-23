import React, { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { ContactSection } from './components/ContactSection';
import { ExperienceCredentials } from './components/ExperienceCredentials';
import { HeroPortraitStage } from './components/HeroPortraitStage';
import { SkillsMatrix3D } from './components/SkillsMatrix3D';
import { TechCartArchitecture3D } from './components/TechCartArchitecture3D';
import { MARQUEE_ITEMS, PROFILE, PROOF_METRICS } from './data/resumeData';

const NAV_LINKS = [
  { href: '#architecture', label: 'Architecture' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#contact', label: 'Contact' },
];

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  return (
    <div id="top" className="min-h-screen arch-canvas text-[#F4F5F7]">
      {/* Top Bar Contract: Single Row, 3 Exact Zones */}
      <header className="sticky top-0 z-40 h-16 bg-[#07090C]/85 backdrop-blur-md border-b border-white/[0.08]">
        <div className="max-w-[1200px] h-full mx-auto px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#F4F5F7] hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#98A2B3]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-line hover:text-[#F4F5F7] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={PROFILE.resumePdfSrc}
              download="Arulnambi_M_AWS_DevOps_Engineer_Resume.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#F2B705] text-[#07090C] text-xs font-semibold hover:bg-[#FACC15] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileNavOpen((open) => !open)}
              aria-expanded={mobileNavOpen}
              aria-label="Toggle navigation menu"
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/12 text-[#F4F5F7] hover:border-[#F2B705] transition-colors cursor-pointer"
            >
              {mobileNavOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden bg-[#0D1117] border-b border-white/10 px-6 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="py-2 text-sm font-medium text-[#E4E7EC] hover:text-[#F2B705] transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={PROFILE.resumePdfSrc}
                download="Arulnambi_M_AWS_DevOps_Engineer_Resume.pdf"
                onClick={() => setMobileNavOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F2B705] text-[#07090C] text-sm font-semibold"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Download Resume PDF</span>
              </a>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Split-Screen Hero with 3D CSS Parallax Portrait Stage */}
        <section className="pt-12 pb-16 lg:pt-16 lg:pb-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Column: Editorial Typographic Hierarchy */}
              <div className="lg:col-span-6 flex flex-col justify-center py-4 lg:py-8">
                <p className="text-xs sm:text-sm text-[#98A2B3]">
                  <span className="text-[#F2B705] font-medium">{PROFILE.role}</span>
                  <span className="mx-2 text-white/25" aria-hidden="true">
                    ·
                  </span>
                  <span>{PROFILE.location}</span>
                </p>

                <h1 className="mt-5 font-display text-[clamp(2.35rem,4.3vw,3.85rem)] font-semibold leading-[1.06] tracking-tight text-[#F4F5F7]">
                  Architecting resilient AWS cloud & container systems.
                </h1>

                <p className="mt-6 text-[15px] sm:text-base leading-relaxed text-[#98A2B3] max-w-[60ch]">
                  {PROFILE.summary}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-5">
                  <a
                    href="#architecture"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#F2B705] text-[#07090C] text-sm font-semibold hover:bg-[#FACC15] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705]"
                  >
                    <span>Explore 3D Architecture</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#E4E7EC] hover:text-[#F2B705] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                  >
                    <span>Contact Arulnambi</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                {/* Quiet Unboxed Direct Links */}
                <div className="mt-10 pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#98A2B3]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="hover:text-[#F4F5F7] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#F4F5F7] transition-colors"
                  >
                    {PROFILE.linkedinLabel}
                  </a>
                  <span className="text-white/20" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{PROFILE.phoneFormatted}</span>
                </div>
              </div>

              {/* Right Column: Interactive 3D Depth Portrait Showcase */}
              <div className="lg:col-span-6">
                <HeroPortraitStage />
              </div>
            </div>

            {/* Full-Width Proof Strip Below Hero Split */}
            <div className="mt-14 pt-8 border-t border-white/[0.09] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROOF_METRICS.map((metric) => (
                <div key={metric.label}>
                  <p className="font-display text-2xl sm:text-3xl font-semibold text-[#F4F5F7] tracking-tight tabular-nums">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#E4E7EC]">{metric.label}</p>
                  <p className="mt-1 text-xs text-[#98A2B3] leading-relaxed">{metric.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Subtle Architectural Marquee Section Divider */}
        <div
          aria-hidden="true"
          className="border-y border-white/[0.08] bg-[#0B0E13] py-4 overflow-hidden select-none"
        >
          <div className="marquee-track">
            {[0, 1].map((loopIndex) => (
              <div key={loopIndex} className="flex items-center shrink-0">
                {MARQUEE_ITEMS.map((item) => (
                  <span
                    key={`${loopIndex}-${item}`}
                    className="inline-flex items-center text-xs font-mono text-[#98A2B3] tracking-wide whitespace-nowrap"
                  >
                    <span className="px-5">{item}</span>
                    <span className="text-[#F2B705]/60">·</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* 01. Featured Project: Interactive 3D Isometric AWS Architecture */}
        <TechCartArchitecture3D />

        {/* 02. Technical Skills: Filterable 3D Tilt Cards */}
        <SkillsMatrix3D />

        {/* 03 & 04. Experience Timeline + Education & 3D Flip Certifications */}
        <ExperienceCredentials />

        {/* 05. Contact & Direct Resume Access */}
        <ContactSection />
      </main>

      {/* Minimal Quiet Footer */}
      <footer className="border-t border-white/[0.08] py-10">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#98A2B3]">
          <p>
            {PROFILE.name} · {PROFILE.role} · {PROFILE.location}
          </p>
          <div className="flex items-center gap-5">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#F4F5F7] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#F4F5F7] transition-colors"
            >
              Email
            </a>
            <a href="#top" className="hover:text-[#F2B705] transition-colors">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
