import React, { useState } from 'react';
import { Check, Copy, RotateCw } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, EXPERIENCE_ITEMS } from '../data/resumeData';

export const ExperienceCredentials: React.FC = () => {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleCopyCredential = async (e: React.MouseEvent, id: string, value: string) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="experience"
      className="py-24 lg:py-28 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left 7 Columns: Hands-On Experience */}
          <div className="lg:col-span-7">
            <p className="text-xs font-mono text-[#F2B705] tracking-wide">
              03. Experience & Training
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              Hands-on cloud, DevOps & UI/UX workflows
            </h2>

            <div className="mt-10 divide-y divide-white/[0.08]">
              {EXPERIENCE_ITEMS.map((item) => (
                <article key={item.id} className="py-8 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-[#F4F5F7]">
                      <span className="font-mono text-sm text-[#F2B705] mr-2.5 tabular-nums">
                        {item.index}
                      </span>
                      {item.role}
                    </h3>
                    {item.period && (
                      <span className="text-xs font-mono text-[#98A2B3] tabular-nums">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-[#98A2B3] flex flex-wrap items-center gap-y-1">
                    <span className="text-[#E4E7EC] font-medium">{item.organization}</span>
                    {item.employmentType && (
                      <>
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span>{item.employmentType}</span>
                      </>
                    )}
                    {item.location && (
                      <>
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span>{item.location}</span>
                      </>
                    )}
                    {item.credentialId && (
                      <>
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-xs text-[#F2B705] tabular-nums">
                          ID: {item.credentialId}
                        </span>
                      </>
                    )}
                  </p>

                  {(item.program || item.startDateNote) && (
                    <p className="mt-1.5 text-xs font-mono text-[#F2B705]/90 flex flex-wrap items-center gap-y-1">
                      {item.program && <span>{item.program}</span>}
                      {item.program && item.startDateNote && (
                        <span className="mx-2 text-white/25" aria-hidden="true">
                          ·
                        </span>
                      )}
                      {item.startDateNote && <span className="text-[#98A2B3]">{item.startDateNote}</span>}
                    </p>
                  )}

                  {item.summary && (
                    <p className="mt-4 text-[15px] leading-relaxed text-[#D0D5DD]">
                      {item.summary}
                    </p>
                  )}

                  <ul className="mt-5 space-y-3">
                    {item.bullets.map((bullet, idx) => (
                      <li
                        key={idx}
                        className="text-[15px] leading-relaxed text-[#98A2B3] pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[10px] before:w-1.5 before:h-px before:bg-[#F2B705]"
                      >
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>

          {/* Right 5 Columns: Education & Interactive 3D Flip Certifications */}
          <div id="credentials" className="lg:col-span-5 scroll-mt-24">
            <p className="text-xs font-mono text-[#F2B705] tracking-wide">
              04. Education & Certifications
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              Academic & verified credentials
            </h2>

            {/* Education Block */}
            <div className="mt-10 rounded-2xl bg-[#10141A] border border-white/[0.09] p-6">
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#98A2B3]">
                <span className="text-[#F2B705]">Degree</span>
                <span className="tabular-nums">{EDUCATION.period}</span>
              </div>
              <h3 className="mt-3 text-lg font-semibold text-[#F4F5F7]">{EDUCATION.degree}</h3>
              <p className="mt-1.5 text-sm text-[#98A2B3]">{EDUCATION.institution}</p>
              <div className="mt-4 pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs text-[#98A2B3]">
                <span>{EDUCATION.location}</span>
                <span className="font-mono text-[#F4F5F7] tabular-nums">
                  CGPA: {EDUCATION.cgpa}
                </span>
              </div>
            </div>

            {/* Interactive 3D Flip Certification Plaques */}
            <div className="mt-6 space-y-5">
              {CERTIFICATIONS.map((cert) => {
                const isFlipped = !!flippedIds[cert.id];
                return (
                  <div key={cert.id} className="flip-scene">
                    <div className={`flip-card ${isFlipped ? 'is-flipped' : ''}`}>
                      {/* Front Face */}
                      <div className="flip-face flip-face-front rounded-2xl bg-[#10141A] border border-white/[0.09] p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#98A2B3]">
                            <span className="text-[#F2B705]">{cert.issuer}</span>
                            <button
                              type="button"
                              onClick={() => toggleFlip(cert.id)}
                              className="inline-flex items-center gap-1.5 text-[#98A2B3] hover:text-[#F4F5F7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                            >
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Inspect</span>
                            </button>
                          </div>
                          <h3 className="mt-3 text-base font-semibold text-[#F4F5F7] leading-snug">
                            {cert.title}
                          </h3>
                        </div>

                        <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3 text-xs">
                          <span className="font-mono text-[#98A2B3] truncate tabular-nums">
                            {cert.statusLine}
                          </span>
                          {cert.credentialId && (
                            <button
                              type="button"
                              onClick={(e) =>
                                handleCopyCredential(e, cert.id, cert.credentialId!)
                              }
                              className="inline-flex items-center gap-1 text-[#F2B705] hover:text-[#FACC15] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                            >
                              {copiedId === cert.id ? (
                                <>
                                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Copy ID</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Back Face (180deg rotated in 3D) */}
                      <div className="flip-face flip-face-back rounded-2xl bg-[#161C24] border border-[#F2B705]/35 p-6 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-3 text-xs font-mono">
                            <span className="text-[#F2B705]">Covered Curriculum</span>
                            <button
                              type="button"
                              onClick={() => toggleFlip(cert.id)}
                              className="inline-flex items-center gap-1.5 text-[#98A2B3] hover:text-[#F4F5F7] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
                            >
                              <RotateCw className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>Flip back</span>
                            </button>
                          </div>
                          <p className="mt-3 text-xs leading-relaxed text-[#E4E7EC]">
                            {cert.backSummary}
                          </p>
                        </div>

                        <p className="pt-3 border-t border-white/[0.08] text-xs text-[#98A2B3] leading-relaxed">
                          {cert.coveredAreas.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
