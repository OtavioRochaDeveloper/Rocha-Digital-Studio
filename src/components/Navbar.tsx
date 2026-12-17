import { useState } from 'react';
import { ArrowRightIcon, CloseIcon, MenuIcon, RochaLogoMark } from './Icons';

const NAV_LINKS = [
  { href: '#servicos', label: 'O que fazemos' },
  { href: '#projetos', label: 'Projetos' },
  { href: '#como-funciona', label: 'Como funciona' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-subtle)] bg-[#302C20]/95 backdrop-blur-sm">
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-5 py-4 sm:px-8">
        <a
          href="#topo"
          className="group inline-flex items-center gap-3 text-[var(--text-primary)]"
          aria-label="Rocha Digital — Voltar ao topo"
        >
          <RochaLogoMark className="h-7 w-7 text-[var(--text-primary)] transition-colors duration-200 group-hover:text-[var(--accent-blue)]" />
          <span className="flex flex-col leading-none">
            <span className="font-display text-lg font-bold tracking-tight">
              rocha<span className="font-normal text-[var(--text-secondary)]">digital</span>
            </span>
            <span className="font-mono-tech mt-1 text-[10px] tracking-[0.22em] text-[var(--text-secondary)]">
              ESTÚDIO DIGITAL
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors duration-150 hover:text-[var(--text-primary)]"
            >
              {link.label}
            </a>
          ))}

          <a href="#montador" className="btn-cta-primary text-sm">
            Vamos criar juntos
            <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
          </a>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)] md:hidden"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="menu-mobile"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu de navegação'}
        >
          {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="menu-mobile"
          aria-label="Navegação mobile"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-5 md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-[var(--text-primary)] hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#montador"
              onClick={() => setMobileOpen(false)}
              className="btn-cta-primary mt-2 w-full"
            >
              Vamos criar juntos
              <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
