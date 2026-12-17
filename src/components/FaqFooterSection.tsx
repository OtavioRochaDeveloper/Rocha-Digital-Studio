import { useState } from 'react';
import { FAQ_ITEMS } from '../data/siteContent';
import { GITHUB_LINKS } from '../data/links';
import { ArrowUpRightIcon, GithubIcon, PlusIcon, RochaLogoMark } from './Icons';

export function FaqFooterSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <>
      <section id="faq" className="border-t border-[var(--border-subtle)] py-20 lg:py-28">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl leading-tight font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Boas perguntas.
              <br />
              Respostas claras.
            </h2>
            <p className="mt-4 max-w-[40ch] text-sm leading-relaxed text-[var(--text-secondary)]">
              Dúvidas comuns sobre escopo, prazos, funcionamento do montador e evolução do projeto.
            </p>
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                      className="flex min-h-[64px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
                    >
                      <span>{item.question}</span>
                      <PlusIcon
                        className={`h-5 w-5 shrink-0 text-[var(--accent-blue)] transition-transform duration-200 ${
                          isOpen ? 'rotate-45' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="pb-6 pr-8 text-sm leading-relaxed text-[var(--text-secondary)]"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1200px] px-5 py-14 sm:px-8">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-10">
              <a
                href="#topo"
                className="inline-flex items-center gap-3 text-[var(--text-primary)]"
                aria-label="Rocha Digital — Voltar ao topo"
              >
                <RochaLogoMark className="h-7 w-7 text-[var(--text-primary)]" />
                <span className="flex flex-col leading-none">
                  <span className="font-display text-lg font-bold tracking-tight">
                    rocha<span className="font-normal text-[var(--text-secondary)]">digital</span>
                  </span>
                  <span className="font-mono-tech mt-1 text-[10px] tracking-[0.22em] text-[var(--text-secondary)]">
                    ESTÚDIO DIGITAL
                  </span>
                </span>
              </a>

              <p className="max-w-[30ch] text-sm leading-relaxed text-[var(--text-secondary)]">
                Uma porta aberta para o próximo passo do seu negócio.
              </p>
            </div>

            <a
              href={GITHUB_LINKS.repositories}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[48px] items-center gap-2.5 border-b border-[var(--border-strong)] pb-1 font-display text-xl font-bold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] sm:text-2xl"
            >
              <span>Vamos criar algo bom.</span>
              <ArrowUpRightIcon className="h-5 w-5 text-[var(--accent-blue)] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          <div className="mt-10 flex flex-col justify-between gap-4 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
            <p>© 2026 Rocha Digital · Otávio Rocha</p>
            <p>Privacidade: nenhum dado do montador é enviado automaticamente.</p>
            <a
              href={GITHUB_LINKS.profile}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              <span>github.com/OtavioRochaDeveloper</span>
              <ArrowUpRightIcon className="h-3.5 w-3.5 text-[var(--accent-blue)]" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
