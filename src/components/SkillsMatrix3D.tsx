import React, { useRef, useState } from 'react';
import { SKILL_DOMAINS, type SkillDomain } from '../data/resumeData';

type FilterId = 'all' | SkillDomain['id'];

const FILTER_TABS: { id: FilterId; label: string }[] = [
  { id: 'all', label: 'All Domains' },
  { id: 'aws', label: 'AWS Cloud' },
  { id: 'devops', label: 'DevOps & CI/CD' },
  { id: 'os', label: 'OS & Scripting' },
  { id: 'networking', label: 'Networking & Security' },
  { id: 'uiux', label: 'UI/UX Design' },
];

const TiltSkillCard: React.FC<{ domain: SkillDomain; singleView: boolean }> = ({
  domain,
  singleView,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rx = (0.5 - py) * 8;
    const ry = (px - 0.5) * 10;

    el.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
    el.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
    el.style.setProperty('--mx', `${Math.round(px * 100)}%`);
    el.style.setProperty('--my', `${Math.round(py * 100)}%`);
  };

  const handlePointerLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  };

  return (
    <div className={`tilt-card-wrap ${singleView ? 'lg:col-span-12' : domain.spanClass}`}>
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="tilt-card h-full rounded-2xl bg-[#10141A] border border-white/[0.09] hover:border-[#F2B705]/40 p-6 sm:p-8"
      >
        <div className="tilt-card-inner flex flex-col justify-between h-full">
          <div>
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-mono text-xs text-[#F2B705] tabular-nums">{domain.index}</span>
              <span className="font-mono text-xs text-[#98A2B3] tabular-nums">
                {domain.skills.length} tools
              </span>
            </div>

            <h3 className="mt-4 text-xl sm:text-2xl font-semibold text-[#F4F5F7] tracking-tight">
              {domain.title}
            </h3>
            <p className="mt-2 text-sm text-[#98A2B3] leading-relaxed">{domain.subtitle}</p>
          </div>

          <div className="mt-6 pt-5 border-t border-white/[0.08]">
            <p className="text-[14px] leading-8 text-[#E4E7EC]">
              {domain.skills.map((skill, idx) => (
                <React.Fragment key={skill}>
                  <span>{skill}</span>
                  {idx < domain.skills.length - 1 && (
                    <span className="mx-2 text-[#F2B705]/70" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </p>
          </div>
        </div>
      </article>
    </div>
  );
};

export const SkillsMatrix3D: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleDomains =
    activeFilter === 'all'
      ? SKILL_DOMAINS
      : SKILL_DOMAINS.filter((domain) => domain.id === activeFilter);

  return (
    <section
      id="skills"
      className="py-24 lg:py-28 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#F2B705] tracking-wide">
              02. Technical Capabilities
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              Cloud, automation & systems engineering stack
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#98A2B3]">
              Core AWS infrastructure services, container pipelines, Linux administration, and
              network security primitives practiced in real-world lab and internship environments.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div
            role="tablist"
            aria-label="Filter technical skill domains"
            className="flex items-center gap-1 p-1 rounded-xl bg-[#10141A] border border-white/10 overflow-x-auto max-w-full shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705] ${
                    isSelected
                      ? 'bg-[#F2B705] text-[#07090C]'
                      : 'text-[#98A2B3] hover:text-[#F4F5F7]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {visibleDomains.map((domain) => (
            <TiltSkillCard
              key={domain.id}
              domain={domain}
              singleView={visibleDomains.length === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
