import { useState } from 'react';
import { HERO_TABS } from '../data/siteContent';
import { GITHUB_LINKS } from '../data/links';
import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CoralStar,
  GithubIcon,
  IntegrationIcon,
} from './Icons';

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = HERO_TABS[activeIndex];

  return (
    <section id="topo" className="pt-12 pb-16 sm:pt-16 sm:pb-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-6">
          <p className="font-mono-tech mb-5 text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
            Engenharia de software sob medida
          </p>

          <h1 className="font-display text-[2.45rem] leading-[1.06] font-extrabold text-[var(--text-primary)] sm:text-[3.4rem] lg:text-[3.75rem]">
            Sites, sistemas e automações com arquitetura real.
          </h1>

          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Do desenho da interface ao banco de dados e deploy em produção: soluções digitais
            construídas com autonomia técnica, código limpo e foco no problema real.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#montador" className="btn-cta-primary">
              Monte seu projeto
              <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
            </a>

            <a href="#projetos" className="btn-cta-secondary">
              Ver projetos reais
              <ArrowDownIcon className="h-4 w-4 text-[var(--text-secondary)]" />
            </a>
          </div>

          <p className="mt-8 flex items-center gap-2.5 text-sm text-[var(--text-secondary)]">
            <CoralStar className="h-3.5 w-3.5 shrink-0 text-[var(--accent-coral)]" />
            <span>Portfólio técnico de Otávio Rocha com repositórios abertos no GitHub.</span>
          </p>
        </div>

        {/* Coluna Direita — Visão Interativa */}
        <div className="lg:col-span-6">
          <div className="rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6">
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                AUTONOMIA DE PONTA A PONTA
              </span>
              <span className="font-mono-tech text-xs text-[var(--accent-blue)]">
                {currentTab.step}
              </span>
            </div>

            {/* Portal da marca */}
            <div className="relative my-5 flex h-44 items-center justify-center overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[#232018] sm:h-48">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-32 w-64 rounded-full border border-[#57B0FF]/20"
                style={{ transform: 'rotate(-14deg)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute h-24 w-56 rounded-full border border-[#F2EDE5]/10"
                style={{ transform: 'rotate(10deg)' }}
              />

              <div
                aria-hidden="true"
                className="relative flex h-28 w-24 items-end justify-center rounded-t-full border-2 border-[#57B0FF]/80 bg-gradient-to-b from-[#21324A] to-[#162133] shadow-[0_0_32px_rgba(87,176,255,0.2)]"
              >
                <div className="h-20 w-14 rounded-t-full border border-b-0 border-[#F2EDE5]/25 bg-[#1B2A40]" />
              </div>

              <div
                aria-hidden="true"
                className="absolute top-6 left-6 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-blue)]"
              >
                <ArrowUpRightIcon className="h-4 w-4" />
              </div>

              <div
                aria-hidden="true"
                className="absolute right-6 bottom-6 flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--accent-coral)]"
              >
                <IntegrationIcon className="h-4 w-4" />
              </div>
            </div>

            {/* Widget de Abas */}
            <div className="rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
              <div
                role="tablist"
                aria-label="Pilares de engenharia da Rocha Digital"
                className="grid grid-cols-3 gap-1.5 rounded-[8px] bg-[var(--bg-surface)] p-1"
              >
                {HERO_TABS.map((tab, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      id={`hero-tab-${tab.id}`}
                      aria-selected={isSelected}
                      aria-controls={`hero-panel-${tab.id}`}
                      onClick={() => setActiveIndex(idx)}
                      className={`min-h-[40px] cursor-pointer rounded-[6px] px-2 text-xs font-medium transition-colors sm:text-sm ${
                        isSelected
                          ? 'border border-[var(--border-cta)] bg-[var(--bg-navy)] text-[var(--text-primary)]'
                          : 'border border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                role="tabpanel"
                id={`hero-panel-${currentTab.id}`}
                aria-labelledby={`hero-tab-${currentTab.id}`}
                className="mt-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono-tech text-[11px] tracking-[0.12em] text-[var(--accent-blue)]">
                    {currentTab.kicker}
                  </span>
                  <CoralStar className="h-4 w-4 text-[var(--accent-coral)]" />
                </div>

                <h2 className="font-display mt-2 text-lg leading-snug font-bold text-[var(--text-primary)] sm:text-xl">
                  {currentTab.headline}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {currentTab.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
                  <span className="font-mono-tech">{currentTab.footerLeft}</span>
                  <a
                    href={GITHUB_LINKS.repositories}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-blue)] hover:underline"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Explorar GitHub
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <p className="font-mono-tech mt-3 text-center text-[10px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              ROCHA DIGITAL • ENGENHARIA FULL-STACK
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
