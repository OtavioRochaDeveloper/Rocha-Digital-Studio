import { useState } from 'react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/siteContent';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

function ProjectPreview({ project }: { project: ProjectItem }) {
  if (project.previewType === 'fcs') {
    return (
      <div className="relative flex h-60 flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#24322B] p-5 sm:h-64">
        <div className="rounded-[10px] border border-white/10 bg-[#1B2023] p-4 shadow-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-mono-tech font-medium text-[#F2EDE5]">FCS • Orbital Core</span>
            <span className="rounded bg-[#2C3A33] px-2 py-0.5 font-mono-tech text-[10px] text-[#34D399]">
              CI PASS • 0 CVEs
            </span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-md border border-white/10 bg-[#252A2E] p-2.5">
              <p className="text-[10px] text-[#B8B2A6]">Entradas</p>
              <p className="font-mono-tech mt-1 text-xs font-semibold text-[#F2EDE5] sm:text-sm">
                R$ 12.400
              </p>
            </div>
            <div className="rounded-md border border-white/10 bg-[#252A2E] p-2.5">
              <p className="text-[10px] text-[#B8B2A6]">Saídas</p>
              <p className="font-mono-tech mt-1 text-xs font-semibold text-[#F2EDE5] sm:text-sm">
                R$ 4.180
              </p>
            </div>
            <div className="rounded-md bg-[#2A6F56] p-2.5">
              <p className="text-[10px] text-[#E6FAF2]">Saldo 30d</p>
              <p className="font-mono-tech mt-1 text-xs font-semibold text-white sm:text-sm">
                R$ 8.220
              </p>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-2 font-mono-tech text-[11px] text-[#B8B2A6]">
            <span>Repository Pattern • Dual Theme</span>
            <span className="text-[#34D399]">Vitest ✓</span>
          </div>
        </div>
        <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#B8C7BE]">
          {project.statusBadge}
        </p>
      </div>
    );
  }

  if (project.previewType === 'estock') {
    const bars = [42, 68, 38, 86, 52, 60, 92, 48, 74, 58];
    return (
      <div className="relative flex h-60 flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#2B3038] p-5 sm:h-64">
        <div className="rounded-[10px] border border-white/10 bg-[#1F242C] p-4 shadow-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-display font-bold text-[#F2EDE5]">E-Stock • RBAC</span>
            <span className="font-mono-tech text-[10px] text-[#57B0FF]">Admin / Sale / Customer</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <div className="rounded-md border border-white/10 bg-[#262C36] p-2">
              <p className="text-[10px] text-[#B8B2A6]">SKUs Ativos</p>
              <p className="font-mono-tech text-sm font-semibold text-[#F2EDE5]">128</p>
            </div>
            <div className="rounded-md border border-white/10 bg-[#262C36] p-2">
              <p className="text-[10px] text-[#B8B2A6]">Vendas</p>
              <p className="font-mono-tech text-sm font-semibold text-[#F2EDE5]">24</p>
            </div>
            <div className="rounded-md border border-white/10 bg-[#262C36] p-2">
              <p className="text-[10px] text-[#B8B2A6]">Papéis</p>
              <p className="font-mono-tech text-sm font-semibold text-[#57B0FF]">3 RBAC</p>
            </div>
          </div>
          <div className="mt-3 flex h-11 items-end gap-1.5" aria-hidden="true">
            {bars.map((height, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-sm"
                style={{
                  height: `${height}%`,
                  backgroundColor: i === 3 || i === 6 ? '#57B0FF' : 'rgba(87,176,255,0.35)',
                }}
              />
            ))}
          </div>
        </div>
        <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#BAC2CE]">
          {project.statusBadge}
        </p>
      </div>
    );
  }

  if (project.previewType === 'cadencia') {
    return (
      <div className="relative flex h-60 flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#3D3228] p-5 sm:h-64">
        <div className="rounded-[10px] border border-white/10 bg-[#212327] p-4 shadow-md">
          <div className="flex items-center justify-between text-xs">
            <span className="font-display font-bold text-[#FF9C71]">Cadência • Dashboard</span>
            <span className="font-mono-tech text-[10px] text-[#34D399]">Supabase RLS 100%</span>
          </div>
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between rounded-md border border-white/10 bg-[#2A2D34] p-2.5">
              <div>
                <p className="text-xs font-semibold text-[#F2EDE5]">Radar Anti-Evasão</p>
                <p className="mt-0.5 text-[11px] text-[#B8B2A6]">Check-in semanal e timeline viva</p>
              </div>
              <span className="rounded bg-[#FF9C71]/20 px-2 py-0.5 font-mono-tech text-[10px] text-[#FF9C71]">
                /dashboard
              </span>
            </div>
            <div className="flex items-center justify-between rounded-md border border-white/10 bg-[#2A2D34] p-2.5">
              <div>
                <p className="text-xs font-semibold text-[#F2EDE5]">Modo Treino 1-Toque</p>
                <p className="mt-0.5 text-[11px] text-[#B8B2A6]">PR automático e treinos versionados</p>
              </div>
              <span className="rounded bg-[#57B0FF]/20 px-2 py-0.5 font-mono-tech text-[10px] text-[#57B0FF]">
                /app
              </span>
            </div>
          </div>
        </div>
        <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#CFC3B8]">
          {project.statusBadge}
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex h-60 flex-col justify-between overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#1D3049] p-5 sm:h-64">
      <div className="rounded-[10px] border border-[#57B0FF]/25 bg-[#152236] p-4 shadow-md">
        <div className="flex items-center justify-between text-xs">
          <span className="font-mono-tech text-[#57B0FF]">eurostore-ofertas-bot</span>
          <span className="font-mono-tech text-[10px] text-[#34D399]">0 DEPS • NODE.JS</span>
        </div>
        <div className="mt-3 space-y-2 font-mono-tech text-xs">
          <div className="flex items-center justify-between rounded bg-white/5 px-2.5 py-1.5">
            <span>
              <strong className="text-[#FF9C71]">$</strong> npm run dry-run
            </span>
            <span className="text-[#34D399]">VALIDATED</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/5 px-2.5 py-1.5">
            <span>
              <strong className="text-[#57B0FF]">$</strong> npm run send-next
            </span>
            <span className="text-[#34D399]">TELEGRAM OK</span>
          </div>
          <div className="flex items-center justify-between rounded bg-white/5 px-2.5 py-1.5">
            <span>
              <strong className="text-[#FF9C71]">$</strong> npm run status-pack
            </span>
            <span className="text-[#34D399]">WHATSAPP READY</span>
          </div>
        </div>
      </div>
      <p className="font-mono-tech text-[10px] tracking-[0.12em] text-[#B9CBE2]">
        {project.statusBadge}
      </p>
    </div>
  );
}

export function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');

  const filteredProjects =
    selectedCategory === 'Todos'
      ? PROJECTS
      : PROJECTS.filter((item) => item.filterCategory === selectedCategory);

  return (
    <section id="projetos" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              Engenharia em produção
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Projetos reais que viraram código.
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end lg:text-right">
            Sistemas, plataformas e automações construídos por Otávio Rocha
            <br />
            com foco em arquitetura limpa, segurança e evolução contínua.
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar projetos por categoria">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const count =
                category === 'Todos'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.filterCategory === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[40px] cursor-pointer rounded-[10px] px-4 text-sm font-medium transition-colors ${
                    active
                      ? 'border border-[var(--border-cta)] bg-[var(--bg-navy)] text-[var(--text-primary)]'
                      : 'border border-transparent text-[var(--text-secondary)] hover:border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {category}{' '}
                  <span className="font-mono-tech ml-1 text-xs opacity-75">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
            PORTFÓLIO DE ENGENHARIA • GITHUB
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <article key={project.id} className="flex flex-col">
              <ProjectPreview project={project} />

              <div className="mt-5 flex items-center justify-between text-xs">
                <span className="font-mono-tech tracking-[0.12em] text-[var(--text-secondary)]">
                  {project.categoryLabel}
                </span>
                <span className="font-mono-tech text-[var(--text-secondary)]">{project.number}</span>
              </div>

              <h3 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                {project.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                {project.description}
              </p>

              <p className="font-mono-tech mt-3 text-xs text-[var(--text-primary)]/85">
                {project.engineeringHighlight}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-4">
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-tech rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 text-xs text-[var(--text-secondary)]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--accent-blue)] transition-colors hover:text-[#82C6FF] hover:underline"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>Ver repositório no GitHub</span>
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-10 max-w-[78ch] text-xs leading-relaxed text-[var(--text-secondary)]">
          Cada projeto acima representa decisões reais de arquitetura, modelagem de dados, segurança
          e automação. Clique em qualquer card para acompanhar o código-fonte, a documentação técnica
          e a evolução dos repositórios no GitHub.
        </p>
      </div>
    </section>
  );
}
