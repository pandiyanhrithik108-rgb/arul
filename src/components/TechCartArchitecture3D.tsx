import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Layers, Maximize2, X } from 'lucide-react';
import {
  TECHCART_HIGHLIGHTS,
  TECHCART_NODES,
  TECHCART_STACK,
  type ArchitectureNode,
} from '../data/resumeData';

type ViewMode = 'isometric' | 'exploded' | 'blueprint';

export const TechCartArchitecture3D: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('isometric');
  const [selectedId, setSelectedId] = useState<string>(TECHCART_NODES[1].id);
  const [modalOpen, setModalOpen] = useState(false);

  const selectedNode: ArchitectureNode =
    TECHCART_NODES.find((node) => node.id === selectedId) ?? TECHCART_NODES[0];

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setModalOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [modalOpen]);

  return (
    <section
      id="architecture"
      className="py-24 lg:py-28 border-t border-white/[0.08] scroll-mt-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-mono text-[#F2B705] tracking-wide">
              01. Featured Cloud Architecture
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F5F7]">
              TechCart — Enterprise E-Commerce & Order Fulfilment System
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#98A2B3]">
              An interactive 3D isometric model of the multi-AZ AWS architecture engineered for
              containerized checkout, private RDS isolation, and asynchronous event processing.
            </p>
          </div>

          {/* Interactive Viewpoint Segmented Control */}
          <div
            role="group"
            aria-label="3D architecture projection controls"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#10141A] border border-white/10 self-start lg:self-auto shrink-0"
          >
            {(
              [
                { id: 'isometric', label: 'Isometric 3D' },
                { id: 'exploded', label: 'Exploded Layers' },
                { id: 'blueprint', label: 'Top Blueprint' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705] ${
                  viewMode === mode.id
                    ? 'bg-[#F2B705] text-[#07090C]'
                    : 'text-[#98A2B3] hover:text-[#F4F5F7]'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main 3D Stage + Architectural Inspector Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Pure Advanced CSS 3D Isometric VPC Scene */}
          <div className="lg:col-span-7 rounded-2xl bg-[#10141A] border border-white/[0.09] p-4 sm:p-6 flex flex-col justify-between overflow-hidden">
            <div className="flex items-center justify-between gap-4 text-xs text-[#98A2B3]">
              <span className="font-mono text-[#F4F5F7]">Amazon VPC · Multi-AZ Topology</span>
              <span>Select any 3D block to inspect</span>
            </div>

            <div className="iso-viewport my-2">
              <div
                className={`iso-plane ${
                  viewMode === 'isometric'
                    ? 'view-isometric'
                    : viewMode === 'exploded'
                      ? 'view-exploded'
                      : 'view-blueprint'
                } max-sm:scale-[0.58] sm:scale-[0.82] lg:scale-[0.92]`}
              >
                {/* VPC Base Plate */}
                <div className="iso-vpc-plate">
                  {/* Animated Dataflow Connector SVG */}
                  <svg
                    viewBox="0 0 520 360"
                    className="absolute inset-0 w-full h-full pointer-events-none"
                    aria-hidden="true"
                  >
                    {/* Edge -> ECS Fargate */}
                    <path
                      d="M 110 134 L 110 208"
                      fill="none"
                      stroke="#F2B705"
                      strokeWidth="2"
                      strokeOpacity="0.7"
                      className="iso-trace-line"
                    />
                    {/* ECS Fargate -> RDS MySQL */}
                    <path
                      d="M 182 262 L 196 262"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="2"
                      strokeOpacity="0.75"
                      className="iso-trace-line"
                    />
                    {/* ECS Fargate -> SQS/Lambda/SNS */}
                    <path
                      d="M 150 208 L 150 176 L 376 176 L 376 134"
                      fill="none"
                      stroke="#F2B705"
                      strokeWidth="2"
                      strokeOpacity="0.6"
                      className="iso-trace-line"
                    />
                    {/* Security Plane -> Private Subnets */}
                    <path
                      d="M 348 262 L 320 262"
                      fill="none"
                      stroke="#94A3B8"
                      strokeWidth="1.5"
                      strokeOpacity="0.55"
                      strokeDasharray="4 4"
                    />
                  </svg>

                  {/* Subnet Zones */}
                  <div className="iso-subnet-public">
                    <span className="block px-3 pt-2 text-[10px] font-mono text-[#F2B705]/90">
                      Public Subnets
                    </span>
                  </div>
                  <div className="iso-subnet-private">
                    <span className="block px-3 pt-2 text-[10px] font-mono text-[#98A2B3]">
                      Private Subnets (Multi-AZ)
                    </span>
                  </div>
                  <div className="iso-subnet-async">
                    <span className="block px-3 pt-2 text-[10px] font-mono text-[#98A2B3]">
                      Async Event Bus
                    </span>
                  </div>

                  {/* Extruded 3D AWS Service Blocks */}
                  {TECHCART_NODES.map((node) => {
                    const isSelected = node.id === selectedNode.id;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedId(node.id)}
                        aria-pressed={isSelected}
                        className={`iso-node-anchor iso-tier-${node.tier} ${node.positionClass} ${
                          isSelected ? 'is-selected' : ''
                        }`}
                      >
                        <div className="iso-block p-3 flex flex-col justify-between">
                          <span className="text-[10px] font-mono text-[#F2B705] truncate">
                            {node.tier.toUpperCase()}
                          </span>
                          <div>
                            <span className="block text-xs font-semibold text-[#F4F5F7] leading-tight">
                              {node.shortLabel}
                            </span>
                            <span className="block mt-1 text-[10px] text-[#98A2B3] truncate">
                              {node.services.slice(0, 2).join(' · ')}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/[0.08] text-xs text-[#98A2B3]">
              <div className="flex items-center gap-2">
                <Layers className="w-3.5 h-3.5 text-[#F2B705]" aria-hidden="true" />
                <span>AWS & DevOps Project · Docker · Ansible · Kubernetes (Kind)</span>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-1.5 font-medium text-[#F4F5F7] hover:text-[#F2B705] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
              >
                <span>Open full brief</span>
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right 5 Columns: Active Tier Specification Panel */}
          <div className="lg:col-span-5 rounded-2xl bg-[#10141A] border border-white/[0.09] p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-3 text-xs font-mono text-[#98A2B3]">
                <span className="text-[#F2B705]">{selectedNode.subnetLabel}</span>
                <span className="tabular-nums">
                  {TECHCART_NODES.findIndex((n) => n.id === selectedNode.id) + 1} /{' '}
                  {TECHCART_NODES.length}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-[#F4F5F7] tracking-tight">
                {selectedNode.title}
              </h3>

              <p className="mt-3 text-[15px] leading-relaxed text-[#98A2B3]">
                {selectedNode.summary}
              </p>

              <div className="mt-6 pt-6 border-t border-white/[0.08]">
                <p className="text-xs font-mono text-[#98A2B3]">Implementation Detail</p>
                <p className="mt-2 text-sm leading-relaxed text-[#E4E7EC]">
                  {selectedNode.implementation}
                </p>
              </div>

              <div className="mt-6 pt-6 border-t border-white/[0.08]">
                <p className="text-xs font-mono text-[#98A2B3]">Services in this layer</p>
                <p className="mt-2 text-sm text-[#F4F5F7] leading-relaxed">
                  {selectedNode.services.join(' · ')}
                </p>
              </div>
            </div>

            {/* Quick Tier Selector List */}
            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <p className="text-xs font-mono text-[#98A2B3] mb-3">Inspect architecture tiers</p>
              <div className="grid grid-cols-1 gap-1.5">
                {TECHCART_NODES.map((node, idx) => {
                  const active = node.id === selectedNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedId(node.id)}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F2B705] ${
                        active
                          ? 'bg-white/[0.07] text-[#F4F5F7]'
                          : 'text-[#98A2B3] hover:text-[#F4F5F7] hover:bg-white/[0.03]'
                      }`}
                    >
                      <span className="truncate">
                        <span className="font-mono text-[#F2B705] mr-2 tabular-nums">
                          0{idx + 1}.
                        </span>
                        {node.shortLabel}
                      </span>
                      <ArrowUpRight
                        className={`w-3.5 h-3.5 shrink-0 ${
                          active ? 'text-[#F2B705]' : 'text-[#98A2B3]/50'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Architecture Brief Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="techcart-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[#10141A] border border-white/15 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-xs font-mono text-[#F2B705]">AWS & DevOps Architecture Brief</p>
                <h3
                  id="techcart-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-semibold text-[#F4F5F7]"
                >
                  TechCart — Enterprise E-Commerce & Order Fulfilment System
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close architecture brief"
                className="p-2 rounded-lg border border-white/10 text-[#98A2B3] hover:text-[#F4F5F7] hover:border-white/25 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-[#F2B705]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 pt-6 border-t border-white/[0.08]">
              <h4 className="text-sm font-mono text-[#98A2B3]">Key Engineering Deliverables</h4>
              <ul className="mt-4 space-y-4">
                {TECHCART_HIGHLIGHTS.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-[#E4E7EC]">
                    <span className="font-mono text-xs text-[#F2B705] mt-1 tabular-nums shrink-0">
                      0{i + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/[0.08]">
              <h4 className="text-sm font-mono text-[#98A2B3]">Complete Technology Stack</h4>
              <p className="mt-3 text-sm leading-loose text-[#F4F5F7]">
                {TECHCART_STACK.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
