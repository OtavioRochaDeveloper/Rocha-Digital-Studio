import { useState } from 'react';
import { PROCESS_STEPS } from '../data/siteContent';
import { GITHUB_LINKS } from '../data/links';
import { ArrowUpRightIcon, GithubIcon } from './Icons';

export function ProcessAuthorSection() {
  const [photoStage, setPhotoStage] = useState<'local' | 'github' | 'fallback'>('local');
  const photoSrc =
    photoStage === 'local'
      ? './otavio-rocha.jpg'
      : 'https://raw.githubusercontent.com/OtavioRochaDeveloper/Rocha-Digital-Studio/main/public/otavio-rocha.jpg';

  return (
    <section id="como-funciona" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              Método de engenharia
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Do diagnóstico à produção.
              <br />
              Com previsibilidade.
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end lg:text-right">
            Processo direto, escopo documentado
            <br />
            e entregas reais versionadas a cada etapa.
          </p>
        </div>

        <ol className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li
              key={step.number}
              className="border-t border-[var(--border-strong)] pt-6"
            >
              <span className="font-mono-tech text-xs font-medium text-[var(--accent-blue)]">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-xl font-bold text-[var(--text-primary)]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                {step.description}
              </p>
              <p className="font-mono-tech mt-4 text-xs text-[var(--text-primary)]/85">
                Entrega: {step.deliverable}
              </p>
            </li>
          ))}
        </ol>

        {/* Bloco Quem está por trás do código */}
        <div className="mt-16 flex flex-col justify-between gap-6 border-t border-[var(--border-subtle)] pt-10 sm:flex-row sm:items-center">
          <div className="flex items-center gap-5">
            <div className="relative flex h-20 w-16 shrink-0 items-center justify-center overflow-hidden rounded-t-full rounded-b-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)]">
              {photoStage !== 'fallback' ? (
                <img
                  src={photoSrc}
                  alt="Foto de Otávio Rocha, engenheiro de software e fundador da Rocha Digital"
                  width={64}
                  height={80}
                  loading="lazy"
                  onError={() =>
                    setPhotoStage((prev) => (prev === 'local' ? 'github' : 'fallback'))
                  }
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <span className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)]">
                  OR
                </span>
              )}
            </div>

            <div>
              <p className="font-mono-tech text-[11px] tracking-[0.14em] text-[var(--text-secondary)] uppercase">
                Quem assina a engenharia
              </p>
              <h3 className="font-display mt-1 text-xl font-bold text-[var(--text-primary)]">
                Otávio Rocha
              </h3>
              <p className="mt-1 max-w-[58ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                Desenvolvedor Full Stack em formação em Engenharia de Software, atuando com
                autonomia em aplicações web (React/Next.js), APIs REST, modelagem PostgreSQL com RLS
                e automações em Node.js.
              </p>
            </div>
          </div>

          <a
            href={GITHUB_LINKS.profile}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta-primary shrink-0"
          >
            <GithubIcon className="h-4 w-4 text-[var(--accent-blue)]" />
            <span>Explorar o GitHub</span>
            <ArrowUpRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
          </a>
        </div>
      </div>
    </section>
  );
}
