import { SERVICES, type ServiceId } from '../data/siteContent';
import {
  ArrowRightIcon,
  AutomationIcon,
  IntegrationIcon,
  LandingIcon,
  SiteIcon,
} from './Icons';

interface ServicesSectionProps {
  onSelectService: (serviceId: ServiceId) => void;
}

function ServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'h-6 w-6 text-[var(--accent-blue)]';
  switch (id) {
    case 'site':
      return <SiteIcon className={cls} />;
    case 'landing':
      return <LandingIcon className={cls} />;
    case 'automacao':
      return <AutomationIcon className={cls} />;
    case 'integracao':
      return <IntegrationIcon className={cls} />;
  }
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="servicos" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono-tech text-xs tracking-[0.14em] text-[var(--text-secondary)] uppercase">
              O que fazemos
            </p>
            <h2 className="font-display mt-3 text-3xl leading-tight font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              O digital certo para o seu momento.
            </h2>
          </div>

          <p className="text-base leading-relaxed text-[var(--text-secondary)] lg:col-span-5 lg:justify-self-end lg:text-right">
            Você traz o desafio do negócio.
            <br />
            Desenhamos e construímos o caminho.
          </p>
        </div>

        {/* Grade arquitetônica contínua 1px */}
        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className={`flex flex-col justify-between p-6 sm:p-7 ${
                idx !== 0 ? 'border-t border-[var(--border-subtle)] sm:border-t-0' : ''
              } ${idx >= 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                idx % 2 === 1 ? 'sm:border-l' : ''
              } ${idx > 0 ? 'lg:border-l' : ''} border-[var(--border-subtle)]`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <ServiceIcon id={service.id} />
                  <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                    {service.number}
                  </span>
                </div>

                <h3 className="font-display mt-8 text-xl font-bold text-[var(--text-primary)]">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5 text-sm text-[var(--text-primary)]/90">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-0.5 font-mono-tech text-xs text-[var(--accent-blue)]"
                      >
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-[var(--border-subtle)] pt-5">
                <a
                  href="#montador"
                  onClick={() => onSelectService(service.id)}
                  className="group inline-flex min-h-[44px] w-full items-center justify-between text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-blue)]"
                >
                  <span>{service.ctaLabel}</span>
                  <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)] transition-transform duration-150 group-hover:translate-x-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-sm text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>
            <strong className="font-semibold text-[var(--text-primary)]">
              Não sabe por onde começar?
            </strong>{' '}
            Conte o que você precisa resolver no montador de projeto.
          </p>
          <a
            href="#montador"
            className="inline-flex min-h-[44px] items-center gap-1.5 font-medium text-[var(--accent-blue)] hover:underline"
          >
            Montar pedido agora
            <ArrowRightIcon className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
