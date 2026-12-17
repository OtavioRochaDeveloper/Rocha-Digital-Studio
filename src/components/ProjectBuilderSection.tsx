import { useMemo, useState } from 'react';
import { SERVICES, type ServiceId } from '../data/siteContent';
import { GITHUB_LINKS } from '../data/links';
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  AutomationIcon,
  CheckIcon,
  CopyIcon,
  CoralStar,
  DownloadIcon,
  GithubIcon,
  IntegrationIcon,
  LandingIcon,
  LockIcon,
  SiteIcon,
} from './Icons';

interface ProjectBuilderSectionProps {
  selectedServices: ServiceId[];
  onToggleService: (id: ServiceId) => void;
}

function SmallServiceIcon({ id }: { id: ServiceId }) {
  const cls = 'h-5 w-5 shrink-0 text-[var(--accent-blue)]';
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

export function ProjectBuilderSection({
  selectedServices,
  onToggleService,
}: ProjectBuilderSectionProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [unsure, setUnsure] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [goal, setGoal] = useState('');
  const [timeline, setTimeline] = useState('Sem urgência imediata');
  const [copied, setCopied] = useState(false);

  const canProceedStep1 = selectedServices.length > 0 || unsure;

  const summaryText = useMemo(() => {
    const pickedLabels = SERVICES.filter((s) => selectedServices.includes(s.id)).map(
      (s) => s.shortTitle,
    );
    const servicesLine =
      pickedLabels.length > 0
        ? pickedLabels.join(', ')
        : 'Ainda não definido (preciso de ajuda para escolher)';

    return [
      'RESUMO DO PEDIDO — ROCHA DIGITAL STUDIO',
      '----------------------------------------',
      `Serviços: ${servicesLine}`,
      unsure && pickedLabels.length > 0 ? 'Observação: Aberto a orientação de escopo' : '',
      `Negócio / Projeto: ${businessName.trim() || 'Não informado'}`,
      `Objetivo principal: ${goal.trim() || 'Não informado'}`,
      `Prazo desejado: ${timeline}`,
      '----------------------------------------',
      `Portfólio técnico (GitHub): ${GITHUB_LINKS.profile}`,
    ]
      .filter(Boolean)
      .join('\n');
  }, [selectedServices, unsure, businessName, goal, timeline]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3000);
    } catch {
      setCopied(false);
    }
  }

  function handleDownload() {
    const blob = new Blob([summaryText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pedido-rocha-digital.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section
      id="montador"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-navy)] py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:items-start">
        {/* Coluna Esquerda */}
        <div className="lg:col-span-5">
          <p className="font-mono-tech text-xs tracking-[0.14em] text-[#B9CBE2] uppercase">
            Vamos tirar do papel
          </p>
          <h2 className="font-display mt-3 text-3xl leading-[1.08] font-extrabold text-[var(--text-primary)] sm:text-4xl lg:text-[3rem]">
            O seu próximo projeto começa aqui.
          </h2>

          <p className="mt-5 max-w-[44ch] text-base leading-relaxed text-[#D2DFEE]">
            Conte um pouco da sua ideia e monte um pedido claro, no seu ritmo.
          </p>

          <div className="mt-8 flex items-start gap-3">
            <CoralStar className="mt-1 h-4 w-4 shrink-0 text-[var(--accent-coral)]" />
            <p className="text-sm leading-relaxed text-[var(--text-primary)]">
              Não precisa ter tudo definido agora.
              <br />
              Um bom ponto de partida já basta.
            </p>
          </div>

          <div className="mt-8 border-t border-white/15 pt-6">
            <div className="flex items-start gap-3 text-xs leading-relaxed text-[#B9CBE2]">
              <LockIcon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-blue)]" />
              <p>
                <strong className="font-semibold text-[var(--text-primary)]">
                  Você mantém o controle.
                </strong>{' '}
                O pedido fica apenas nesta página até você copiar ou baixar. Nenhum dado é enviado
                automaticamente.
              </p>
            </div>
          </div>
        </div>

        {/* Coluna Direita — Card do Montador em 3 Passos */}
        <div className="lg:col-span-7">
          <div className="rounded-[14px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] p-6 shadow-xl sm:p-8">
            {/* Stepper */}
            <ol
              aria-label="Progresso do montador de projeto"
              className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-5"
            >
              {[
                { num: 1 as const, label: 'Serviços' },
                { num: 2 as const, label: 'Seu negócio' },
                { num: 3 as const, label: 'Resumo' },
              ].map((item) => {
                const isActive = step === item.num;
                const isDone = step > item.num;
                return (
                  <li key={item.num} className="flex items-center gap-2.5 text-sm">
                    <span
                      className={`font-mono-tech flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        isActive
                          ? 'border border-[var(--accent-blue)] bg-[var(--bg-navy)] text-[var(--text-primary)]'
                          : isDone
                            ? 'bg-[#2A6F56] text-white'
                            : 'bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                      }`}
                    >
                      {isDone ? <CheckIcon className="h-3.5 w-3.5" /> : item.num}
                    </span>
                    <span
                      className={
                        isActive || isDone
                          ? 'font-medium text-[var(--text-primary)]'
                          : 'text-[var(--text-secondary)]'
                      }
                    >
                      {item.label}
                    </span>
                  </li>
                );
              })}
            </ol>

            {/* Passo 1: Serviços */}
            {step === 1 && (
              <div className="mt-6">
                <p className="font-mono-tech text-xs text-[var(--text-secondary)]">PASSO 01 / 03</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  O que vamos criar?
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Escolha um ou mais serviços.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SERVICES.map((service) => {
                    const checked = selectedServices.includes(service.id);
                    return (
                      <button
                        key={service.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => onToggleService(service.id)}
                        className={`flex min-h-[76px] cursor-pointer items-center justify-between gap-3 rounded-[10px] border p-4 text-left transition-colors ${
                          checked
                            ? 'border-[var(--accent-blue)] bg-[var(--bg-navy)]/75'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <SmallServiceIcon id={service.id} />
                          <div>
                            <p className="text-sm font-semibold text-[var(--text-primary)]">
                              {service.shortTitle}
                            </p>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {service.shortSubtitle}
                            </p>
                          </div>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                            checked
                              ? 'border-[var(--accent-blue)] bg-[var(--accent-blue)] text-[#191710]'
                              : 'border-[var(--border-strong)] bg-transparent'
                          }`}
                        >
                          {checked && <CheckIcon className="h-3.5 w-3.5" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <label className="mt-5 flex min-h-[44px] cursor-pointer items-center gap-3 text-sm text-[var(--text-secondary)]">
                  <input
                    type="checkbox"
                    checked={unsure}
                    onChange={(e) => setUnsure(e.target.checked)}
                    className="h-4 w-4 rounded border-[var(--border-strong)] accent-[#57B0FF]"
                  />
                  <span>Ainda não sei. Quero ajuda para definir.</span>
                </label>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <span className="font-mono-tech text-xs text-[var(--text-secondary)]">
                    {selectedServices.length === 1
                      ? '1 serviço selecionado'
                      : `${selectedServices.length} serviços selecionados`}
                  </span>

                  <button
                    type="button"
                    disabled={!canProceedStep1}
                    onClick={() => setStep(2)}
                    className="btn-cta-primary"
                  >
                    Continuar
                    <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
                  </button>
                </div>
              </div>
            )}

            {/* Passo 2: Seu negócio */}
            {step === 2 && (
              <div className="mt-6">
                <p className="font-mono-tech text-xs text-[var(--text-secondary)]">PASSO 02 / 03</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  Conte um pouco sobre o seu negócio.
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Essas informações servem apenas para montar o seu resumo local.
                </p>

                <div className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="business-name"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Nome do negócio ou projeto
                    </label>
                    <input
                      id="business-name"
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Ex.: Clínica Horizonte, Loja Alfa, projeto pessoal"
                      className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-goal"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      O que você quer resolver primeiro?
                    </label>
                    <textarea
                      id="project-goal"
                      rows={3}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="Ex.: Quero um site rápido no celular para apresentar meus serviços e automatizar pedidos."
                      className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)]/60"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="project-timeline"
                      className="block text-sm font-medium text-[var(--text-primary)]"
                    >
                      Ritmo desejado
                    </label>
                    <select
                      id="project-timeline"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      className="mt-1.5 w-full rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-3 text-sm text-[var(--text-primary)]"
                    >
                      <option value="Sem urgência imediata">Sem urgência imediata</option>
                      <option value="Próximas 2 a 4 semanas">Próximas 2 a 4 semanas</option>
                      <option value="Preciso lançar o quanto antes">Preciso lançar o quanto antes</option>
                    </select>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-subtle)] pt-5">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="btn-cta-secondary cursor-pointer"
                  >
                    Voltar
                  </button>

                  <button type="button" onClick={() => setStep(3)} className="btn-cta-primary">
                    Ver resumo
                    <ArrowRightIcon className="h-4 w-4 text-[var(--accent-blue)]" />
                  </button>
                </div>
              </div>
            )}

            {/* Passo 3: Resumo */}
            {step === 3 && (
              <div className="mt-6">
                <p className="font-mono-tech text-xs text-[var(--text-secondary)]">PASSO 03 / 03</p>
                <h3 className="font-display mt-2 text-2xl font-bold text-[var(--text-primary)]">
                  Seu resumo está pronto.
                </h3>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Copie o texto abaixo ou baixe o arquivo `.txt`. Nada foi enviado automaticamente.
                </p>

                <pre className="font-mono-tech mt-5 overflow-x-auto rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 text-xs leading-relaxed text-[var(--text-primary)] whitespace-pre-wrap">
                  {summaryText}
                </pre>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button type="button" onClick={handleCopy} className="btn-cta-primary">
                    <CopyIcon className="h-4 w-4 text-[var(--accent-blue)]" />
                    <span>{copied ? 'Resumo copiado' : 'Copiar resumo'}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownload}
                    className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-blue)]"
                  >
                    <DownloadIcon className="h-4 w-4 text-[var(--accent-blue)]" />
                    <span>Baixar .txt</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="btn-cta-secondary ml-auto cursor-pointer"
                  >
                    Editar
                  </button>
                </div>

                <div aria-live="polite" className="mt-3 min-h-[20px] text-xs text-[var(--accent-success)]">
                  {copied ? 'Texto copiado para a área de transferência.' : ''}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--text-secondary)]">
                  <span>Quer explorar os projetos técnicos antes de avançar?</span>
                  <a
                    href={GITHUB_LINKS.repositories}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-[var(--accent-blue)] hover:underline"
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                    Repositórios no GitHub
                    <ArrowUpRightIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
